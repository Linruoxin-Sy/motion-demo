import { motion } from 'motion/react';
import { useRef } from 'react';

export default function App() {
  const constraintRef = useRef(null);

  return (
    <main
      ref={constraintRef}
      className="w-screen h-screen relative grid place-items-center overflow-hidden"
    >
      <motion.div
        className="size-20 bg-amber-500 rounded-xl cursor-pointer"
        whileTap={{
          scale: 0.9,
        }}
        drag
        dragElastic={0.2}
        dragConstraints={constraintRef}
        whileDrag={{
          scale: 1.2,
          rotate: 9,
        }}
      />
    </main>
  );
}
