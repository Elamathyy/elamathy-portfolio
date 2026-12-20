import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GREETINGS = [
  'வணக்கம்',
  'Hello',
  'Namaste',
  'Bonjour',
  'Hola',
  'こんにちは',
  'Welcome',
];

export default function Preloader({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (index === GREETINGS.length - 1) {
      const endTimer = setTimeout(() => {
        setDone(true);
      }, 420);
      return () => clearTimeout(endTimer);
    }

    const delay = index === 0 ? 520 : 190;
    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {!done && (
        <motion.div
          className="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-108%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
        >
          <motion.div
            key={index}
            className="preloader-word"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <span className="preloader-dot" />
            <span>{GREETINGS[index]}</span>
          </motion.div>
          <div className="preloader-curve" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
