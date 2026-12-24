import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import ToastContainer from "./components/Toast";
import LoadingBar from "./components/LoadingBar";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import WhatsAppFloat from "./components/WhatsAppFloat";

const Login = lazy(() => import("./pages/admin/Login"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const ReportsManagement = lazy(() => import("./pages/admin/ReportsManagement"));
const InventoryManagement = lazy(
  () => import("./pages/admin/InventoryManagement"),
);
const VehicleManagement = lazy(() => import("./pages/admin/VehicleManagement"));
const PoskoManagement = lazy(() => import("./pages/admin/PoskoManagement"));
const ActivityManagement = lazy(
  () => import("./pages/admin/ActivityManagement"),
);
const InfoBoardManagement = lazy(
  () => import("./pages/admin/InfoBoardManagement"),
);
const DisasterRecordsManagement = lazy(
  () => import("./pages/admin/DisasterRecordsManagement"),
);
const UsersManagement = lazy(() => import("./pages/admin/UsersManagement"));
const LoginHistory = lazy(() => import("./pages/admin/LoginHistory"));
const AuditLogs = lazy(() => import("./pages/admin/AuditLogs"));
const ProfilePage = lazy(() => import("./pages/admin/ProfilePage"));
const PetugasProfiles = lazy(() => import("./pages/admin/PetugasProfiles"));
const Bidang3Dashboard = lazy(() => import("./pages/admin/Bidang3Dashboard"));
const AirBersihManagement = lazy(
  () => import("./pages/admin/AirBersihManagement"),
);
const BansosManagement = lazy(() => import("./pages/admin/BansosManagement"));
const InfrastrukturManagement = lazy(
  () => import("./pages/admin/InfrastrukturManagement"),
);
const WaterDistribution = lazy(() => import("./pages/admin/WaterDistribution"));
const UnexpectedExpenditure = lazy(
  () => import("./pages/admin/UnexpectedExpenditure"),
);
const LocationManagement = lazy(
  () => import("./pages/admin/LocationManagement"),
);
const PapanInformasi = lazy(() => import("./pages/admin/PapanInformasi"));
const ReportForm = lazy(() => import("./pages/public/ReportForm"));
const TrackStatus = lazy(() => import("./pages/public/TrackStatus"));
const LandingPage = lazy(() => import("./pages/public/LandingPage"));
const DisasterMap = lazy(() => import("./pages/public/DisasterMap"));
const TentangKami = lazy(() => import("./pages/public/TentangKami"));
const StatisticPage = lazy(() => import("./pages/public/StatisticPage"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
    scale: 0.995,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.995,
    transition: {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-slate-600">
          Alamat yang kamu buka tidak tersedia.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}

function PageLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="w-10 h-10 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
      <p className="mt-3 text-sm text-gray-500">Memuat...</p>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <LandingPage />
              </PageWrapper>
            }
          />
          <Route
            path="/lapor"
            element={
              <PageWrapper>
                <ReportForm />
              </PageWrapper>
            }
          />
          <Route
            path="/lacak"
            element={
              <PageWrapper>
                <TrackStatus />
              </PageWrapper>
            }
          />
          <Route
            path="/peta"
            element={
              <PageWrapper>
                <DisasterMap />
              </PageWrapper>
            }
          />
          <Route
            path="/tentang"
            element={
              <PageWrapper>
                <TentangKami />
              </PageWrapper>
            }
          />
          <Route
            path="/statistik"
            element={
              <PageWrapper>
                <StatisticPage />
              </PageWrapper>
            }
          />
          {/* Papan Informasi sudah dipindah ke admin (protected route) */}
          <Route
            path="/admin/login"
            element={
              <PageWrapper>
                <Login />
              </PageWrapper>
            }
          />
          <Route
            path="/admin/papan-informasi"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <PapanInformasi />
                </PageWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route
              path="/admin/dashboard"
              element={
                <PageWrapper>
                  <Dashboard />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <PageWrapper>
                  <ReportsManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/inventory"
              element={
                <PageWrapper>
                  <InventoryManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/vehicles"
              element={
                <PageWrapper>
                  <VehicleManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/posko"
              element={
                <PageWrapper>
                  <PoskoManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/activities"
              element={
                <PageWrapper>
                  <ActivityManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/info-board"
              element={
                <PageWrapper>
                  <InfoBoardManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/disaster-records"
              element={
                <PageWrapper>
                  <DisasterRecordsManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/users"
              element={
                <PageWrapper>
                  <UsersManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/login-history"
              element={
                <PageWrapper>
                  <LoginHistory />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/audit-logs"
              element={
                <PageWrapper>
                  <AuditLogs />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/profile"
              element={
                <PageWrapper>
                  <ProfilePage />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/petugas-profiles"
              element={
                <PageWrapper>
                  <PetugasProfiles />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/bidang3"
              element={
                <PageWrapper>
                  <Bidang3Dashboard />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/bidang3/air-bersih"
              element={
                <PageWrapper>
                  <AirBersihManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/bidang3/bansos"
              element={
                <PageWrapper>
                  <BansosManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/bidang3/infrastruktur"
              element={
                <PageWrapper>
                  <InfrastrukturManagement />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/water-distribution"
              element={
                <PageWrapper>
                  <WaterDistribution />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/unexpected-expenditure"
              element={
                <PageWrapper>
                  <UnexpectedExpenditure />
                </PageWrapper>
              }
            />
            <Route
              path="/admin/locations"
              element={
                <PageWrapper>
                  <LocationManagement />
                </PageWrapper>
              }
            />
          </Route>
          <Route
            path="*"
            element={
              <PageWrapper>
                <NotFound />
              </PageWrapper>
            }
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <LoadingBar />
        <ToastContainer />
        <WhatsAppFloat />
        <AnimatedRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}
