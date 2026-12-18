import { Reorder, motion } from 'motion/react';
import { useState } from 'react';

const sortedNums = Array.from({ length: 100 }, (_, i) => {
  const t = i / 99;
  const from = [213, 185, 143];
  const to = [120, 53, 15];
  const rgb = from.map((c, k) => Math.round(c + (to[k] - c) * t));
  return {
    num: i,
    color: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`,
  };
});

export default function App() {
  const [nums, setNums] = useState(sortedNums);

  function shuffle(arr: any[]) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  return (
    <main className="w-screen h-screen relative grid place-items-center overflow-hidden">
      <div className="flex gap-4">
        <motion.button
          className="text-white text-md font-bold ring-1 ring-white/50 px-4 py-2 rounded-xl cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setNums(shuffle(nums))}
        >
          shuffle
        </motion.button>
        <motion.button
          className="text-white text-md font-bold ring-1 ring-white/50 px-4 py-2 rounded-xl cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setNums(sortedNums)}
        >
          reset
        </motion.button>
      </div>

      <Reorder.Group
        axis="xy"
        values={nums}
        onReorder={setNums}
        className="grid grid-cols-10 gap-2"
      >
        {nums.map((item) => (
          <Reorder.Item
            key={item.num}
            value={item}
            className="size-20 rounded-xl grid place-items-center text-white font-bold cursor-grab active:cursor-grabbing"
            style={{ backgroundColor: item.color }}
            whileDrag={{ scale: 1.1, zIndex: 10 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          >
            {item.num}
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </main>
  );
}
