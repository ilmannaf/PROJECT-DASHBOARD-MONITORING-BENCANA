const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const multer = require("multer");
const sharp = require("sharp");

class UploadError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

const uploadRoot = path.join(__dirname, "../../uploads");
const publicUploadDir = path.join(uploadRoot, "public");
const privateUploadDir = path.join(uploadRoot, "private");

for (const directory of [uploadRoot, publicUploadDir, privateUploadDir]) {
  if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true });
}

const IMAGE_FORMATS = {
  jpeg: "jpg",
  jpg: "jpg",
  png: "png",
  webp: "webp",
};

const MIME_BY_FORMAT = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;
const MAX_DIMENSION = 2400;
const MAX_INPUT_PIXELS = 50_000_000;

const isAllowedFormat = (format, allowed) =>
  Boolean(format) && allowed.has(format);

async function reencodeImage(filePath, allowedFormats) {
  const image = sharp(filePath, {
    limitInputPixels: MAX_INPUT_PIXELS,
    failOn: "error",
  });

  const metadata = await image.metadata();
  const sourceFormat = metadata.format;

  if (!isAllowedFormat(sourceFormat, allowedFormats)) {
    throw new UploadError("Format file harus JPG, PNG, atau WEBP");
  }

  let pipeline = sharp(filePath, {
    limitInputPixels: MAX_INPUT_PIXELS,
    failOn: "error",
  }).rotate();

  pipeline = pipeline.resize({
    width: MAX_DIMENSION,
    height: MAX_DIMENSION,
    fit: "inside",
    withoutEnlargement: true,
  });

  const outputFormat = sourceFormat === "jpg" ? "jpeg" : sourceFormat;

  const data = await pipeline
    .toFormat(
      outputFormat,
      outputFormat === "jpeg"
        ? { quality: 85, progressive: true }
        : { quality: 85 },
    )
    .toBuffer();

  return { format: outputFormat, data };
}

function createUpload({
  destination,
  maxSize = MAX_UPLOAD_SIZE,
  allowedFormats,
}) {
  const allowed = allowedFormats || new Set(["jpeg", "png", "webp"]);

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, destination),
    filename: (_req, file, cb) => {
      const ext = path
        .extname(file.originalname || "")
        .toLowerCase()
        .replace(".", "");
      const safeExt = IMAGE_FORMATS[ext] || "img";
      cb(
        null,
        `upload-${Date.now()}-${crypto.randomBytes(12).toString("hex")}.${safeExt}`,
      );
    },
  });

  const upload = multer({
    storage,
    limits: { fileSize: maxSize },
    fileFilter: (_req, file, cb) => {
      const ext = path
        .extname(file.originalname || "")
        .toLowerCase()
        .replace(".", "");
      const mimeOk = Object.values(MIME_BY_FORMAT).includes(file.mimetype);
      if (allowed.has(ext) && mimeOk) return cb(null, true);
      cb(new UploadError("Format file harus JPG, PNG, atau WEBP"));
    },
  });

  async function processUploads(req) {
    const files = [];
    if (req.file) files.push(req.file);
    if (req.files) {
      if (Array.isArray(req.files)) files.push(...req.files);
      else Object.values(req.files).forEach((group) => files.push(...group));
    }

    const createdPaths = new Set();

    try {
      for (const file of files) {
        const result = await reencodeImage(file.path, allowed);
        const ext = IMAGE_FORMATS[result.format] || "img";
        const filename = `${Date.now()}-${crypto.randomBytes(12).toString("hex")}.${ext}`;
        const newPath = path.join(destination, filename);

        await fs.promises.writeFile(newPath, result.data);
        createdPaths.add(newPath);

        if (file.path !== newPath) {
          await fs.promises.unlink(file.path).catch(() => {});
        }

        file.filename = filename;
        file.path = newPath;
        file.destination = destination;
        file.mimetype = MIME_BY_FORMAT[result.format];
        file.size = result.data.length;
        file.originalname = filename;
      }
    } catch (error) {
      for (const file of files) {
        await fs.promises.unlink(file.path).catch(() => {});
      }
      for (const created of createdPaths) {
        await fs.promises.unlink(created).catch(() => {});
      }
      if (error instanceof UploadError) throw error;
      throw new UploadError(
        "File gagal diproses. Pastikan file bukan gambar yang rusak",
      );
    }
  }

  const wrap =
    (method) =>
    (...args) => {
      const middleware = upload[method](...args);
      return (req, res, next) => {
        middleware(req, res, async (err) => {
          if (err) return next(err);
          try {
            await processUploads(req);
            next();
          } catch (processError) {
            next(processError);
          }
        });
      };
    };

  const wrapped = {};
  for (const method of ["single", "array", "fields", "none"]) {
    if (typeof upload[method] === "function") wrapped[method] = wrap(method);
  }

  return wrapped;
}

const upload = createUpload({ destination: privateUploadDir });
const publicUpload = createUpload({ destination: publicUploadDir });
const uploadJpgUnder2Mb = createUpload({
  destination: privateUploadDir,
  maxSize: 2 * 1024 * 1024,
});
const publicUploadJpgUnder2Mb = createUpload({
  destination: publicUploadDir,
  maxSize: 2 * 1024 * 1024,
});

module.exports = upload;
module.exports.upload = upload;
module.exports.publicUpload = publicUpload;
module.exports.uploadJpgUnder2Mb = uploadJpgUnder2Mb;
module.exports.publicUploadJpgUnder2Mb = publicUploadJpgUnder2Mb;
module.exports.UploadError = UploadError;
