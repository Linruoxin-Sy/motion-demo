import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
  });

  const clipPath = useTransform(
    smoothProgress,
    (v) => `inset(0 ${100 - v * 100}% 0 0)`,
  );

  return (
    <main className="relative min-h-[300vh]">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-white"
        style={{ clipPath }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      />
    </main>
  );
}
