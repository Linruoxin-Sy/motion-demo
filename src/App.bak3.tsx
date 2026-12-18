import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export default function App() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    amount: 1,
  });

  return (
    <main
      className="dark:bg-black"
      style={{ minHeight: '300vh', padding: '100vh 40px 40px' }}
    >
      <div className="flex flex-col gap-16 max-w-100 mx-auto my-0">
        <motion.div
          ref={ref}
          className={`w-full h-37.5 rounded-3xl bg-purple-500 text-white grid place-items-center`}
          initial={{ width: '50%' }}
          whileInView={{ width: '100%' }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          viewport={{
            amount: 1,
          }}
        >
          <p className="font-extrabold">{isInView ? 'Hi' : 'Bye'}</p>
        </motion.div>
      </div>
    </main>
  );
}
