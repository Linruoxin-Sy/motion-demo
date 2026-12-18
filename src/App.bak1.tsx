import { motion } from 'motion/react';
import { useState } from 'react';

const colors = [
  'bg-amber-100',
  'bg-amber-200',
  'bg-amber-300',
  'bg-amber-400',
  'bg-amber-500',
  'bg-amber-600',
  'bg-amber-700',
  'bg-amber-800',
];

export default function App() {
  const [flip, setFlip] = useState(true);
  const [active, setActive] = useState<number | null>(null);

  return (
    <main className="w-screen h-screen relative flex flex-col justify-center items-center">
      <button
        className="absolute top-10 left-[50%] p-2 bg-gray-400 text-white rounded-2xl cursor-pointer"
        onClick={() => {
          setActive(null);
          setFlip(!flip);
        }}
      >
        Toggle
      </button>
      <div
        className={`w-64 gap-2 ${flip ? 'flex flex-col items-center' : 'grid grid-cols-3'}`}
      >
        {colors.map((bg, i) => (
          <motion.div
            key={i}
            className={`size-20 rounded-2xl cursor-pointer ${bg} ${flip ? '' : 'w-full'} ${active === i ? 'col-span-3' : ''}`}
            layout
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            onClick={() => setActive(active === i ? null : i)}
          ></motion.div>
        ))}
      </div>
    </main>
  );
}
