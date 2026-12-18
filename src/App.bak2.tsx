import { motion } from 'motion/react';
import { useState } from 'react';

export default function App() {
  const tabs: {
    label: string;
  }[] = [{ label: 'Home' }, { label: 'Popular' }, { label: 'Trending' }];
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main className="w-screen h-screen flex flex-col justify-center items-center dark:bg-black">
      <div className="flex rounded-2xl border border-white/30 overflow-hidden">
        {tabs.map((tab, i) => (
          <button
            className={`relative isolate px-6 py-2.5 border-none rounded-none cursor-pointer ${activeTab === i ? 'text-black font-semibold' : 'text-white font-normal'}`}
            key={tab.label}
            onClick={() => setActiveTab(i)}
          >
            {activeTab === i && (
              <motion.div
                layoutId="tab-indicator"
                transition={{
                  type: 'spring',
                  stiffness: 100,
                  damping: 20,
                }}
                className="absolute inset-1 rounded-xl bg-amber-300 -z-1"
              ></motion.div>
            )}
            {tab.label}
          </button>
        ))}
      </div>
    </main>
  );
}
