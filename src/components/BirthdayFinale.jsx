
import { motion } from 'framer-motion';
import { Heart, Sparkles, Stars } from 'lucide-react';

const hearts = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 9) % 100}%`,
  delay: (i % 6) * 0.8,
  duration: 7 + (i % 5),
  size: 12 + (i % 4) * 7,
}));

export default function BirthdayFinale() {
  return (
    <main className="birthday-finale">

      <div className="finale-glow" />

      <div className="floating-hearts">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="floating-heart"
            style={{
              left: heart.left,
              fontSize: heart.size,
            }}
            initial={{ y: '110vh', opacity: 0 }}
            animate={{
              y: '-15vh',
              opacity: [0, 0.8, 0.8, 0],
              rotate: [0, 20, -20, 0],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            ♡
          </motion.div>
        ))}
      </div>

      <motion.div
        className="finale-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <motion.div
          className="finale-sparkle"
          animate={{ rotate: 360, scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <Sparkles size={30} />
        </motion.div>

        <p className="finale-eyebrow">
          ♡ A LITTLE SOMETHING JUST FOR YOU ♡
        </p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Happy Birthday,
          <span> Princess.</span>
        </motion.h1>

        <motion.div
          className="finale-heart"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <Heart size={42} fill="currentColor" />
        </motion.div>

        <motion.p
          className="finale-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1.2 }}
        >
          Another year of you being beautiful,
          adorable, slightly annoying...
          and completely unforgettable.
        </motion.p>

        <motion.p
          className="finale-last-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.2 }}
        >
          Here's to more memories, more laughter,
          and a whole lot more of us.
        </motion.p>

        <motion.div
          className="finale-signature"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 1 }}
        >
          <Stars size={15} />
          <span>Forever your favourite person.</span>
          <Stars size={15} />
        </motion.div>

        <motion.div
          className="finale-bottom-heart"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ♡
        </motion.div>
      </motion.div>

      <p className="finale-footer">
        MADE WITH LOVE, JUST FOR YOU.
      </p>

    </main>
  );
}
