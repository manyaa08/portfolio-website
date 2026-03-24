import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#6c63ff] via-[#e942f5] to-[#ff6b6b] z-[60] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
