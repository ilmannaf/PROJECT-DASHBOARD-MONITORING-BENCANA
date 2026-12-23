import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./motion";

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  duration = 0.75,
  once = true,
  amount = 0.18,
  ...rest
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount, margin: "0px 0px -50px 0px" }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
