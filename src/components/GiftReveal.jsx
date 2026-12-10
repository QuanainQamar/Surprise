
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Heart, Sparkles, ArrowRight } from 'lucide-react'

const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.cos((i / 12) * Math.PI * 2) * (75 + (i % 3) * 15),
  y: Math.sin((i / 12) * Math.PI * 2) * (75 + (i % 3) * 15),
  delay: i * 0.045,
  size: i % 3 === 0 ? 25 : 17
}))

export default function GiftReveal({ onContinue }) {
  const [opened, setOpened] = useState(false)

  const openGift = () => {
    if (!opened) setOpened(true)
  }

  return (
    <main className="gift-scene">

      {/* Background decorations */}
      <motion.div
        className="gift-decoration decoration-one"
        animate={{ rotate: [0, 12, -8, 0], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        ✦
      </motion.div>

      <motion.div
        className="gift-decoration decoration-two"
        animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        ♡
      </motion.div>

      <motion.div
        className="gift-decoration decoration-three"
        animate={{ rotate: [0, -15, 15, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        ✧
      </motion.div>

      <motion.div
        className="gift-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >

        <p className="gift-eyebrow">
          <Sparkles size={14} />
          A LITTLE SURPRISE FOR YOU
          <Sparkles size={14} />
        </p>

        <h1 className="gift-heading">
          Something special
          <br />
          <span>is waiting for you.</span>
        </h1>

        <p className="gift-description">
          Because someone as wonderful as you deserves
          a little magic.
        </p>

        {/* Gift box */}
        <motion.div
          className={`gift-box-container ${opened ? 'is-open' : ''}`}
          animate={
            opened
              ? {
                  scale: [1, 1.045, 0.985, 1],
                  y: [0, -9, 2, 0]
                }
              : {
                  y: [0, -7, 0]
                }
          }
          transition={
            opened
              ? {
                  duration: 0.75,
                  times: [0, 0.3, 0.65, 1],
                  ease: 'easeInOut'
                }
              : {
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }
          }
        >

          {/* Soft glow behind the gift */}
          <motion.div
            className="gift-glow"
            animate={
              opened
                ? {
                    opacity: [0.45, 0.9, 0.65],
                    scale: [1, 1.8, 1.65]
                  }
                : {
                    opacity: [0.35, 0.55, 0.35],
                    scale: [1, 1.08, 1]
                  }
            }
            transition={
              opened
                ? { duration: 1.5, ease: 'easeOut' }
                : { duration: 3, repeat: Infinity }
            }
          />

          {/* Cinematic light burst */}
          <AnimatePresence>
            {opened && (
              <motion.div
                className="gift-light-burst"
                initial={{ opacity: 0, scale: 0.1 }}
                animate={{
                  opacity: [0, 0.95, 0.5, 0],
                  scale: [0.1, 1.5, 2.1, 2.5]
                }}
                transition={{
                  duration: 1.4,
                  times: [0, 0.25, 0.65, 1],
                  ease: 'easeOut'
                }}
              />
            )}
          </AnimatePresence>

          {/* Floating sparkles */}
          <AnimatePresence>
            {opened && particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="gift-particle"
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: 0,
                  y: 0,
                  rotate: 0
                }}
                animate={{
                  opacity: [0, 1, 0.8, 0],
                  scale: [0, 1.2, 0.8, 0],
                  x: particle.x,
                  y: particle.y - 35,
                  rotate: [0, 90, 180]
                }}
                transition={{
                  duration: 1.65,
                  delay: 0.25 + particle.delay,
                  ease: 'easeOut'
                }}
                style={{ fontSize: particle.size }}
              >
                {particle.id % 3 === 0 ? '✦' : '✧'}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Gift illustration */}
          <div className="gift-illustration">

            {/* Gift lid */}
            <motion.div
              className="gift-lid"
              initial={false}
              animate={
                opened
                  ? {
                      y: -145,
                      rotate: -22,
                      x: 38,
                      scale: 0.96
                    }
                  : {
                      y: 0,
                      rotate: 0,
                      x: 0,
                      scale: 1
                    }
              }
              transition={
                opened
                  ? {
                      duration: 0.95,
                      delay: 0.12,
                      type: 'spring',
                      stiffness: 75,
                      damping: 11,
                      mass: 0.8
                    }
                  : {
                      duration: 0.5,
                      ease: 'easeOut'
                    }
              }
              style={{ transformOrigin: '15% 85%' }}
            >
              <div className="lid-ribbon" />

              <div className="gift-bow">
                <span className="bow-loop bow-left" />
                <span className="bow-loop bow-right" />
                <span className="bow-knot" />
              </div>
            </motion.div>

            {/* Gift body */}
            <motion.div
              className="gift-body"
              animate={
                opened
                  ? {
                      scale: [1, 1.025, 1],
                      y: [0, 3, 0]
                    }
                  : { scale: 1, y: 0 }
              }
              transition={{
                duration: 0.6,
                ease: 'easeOut'
              }}
            >
              <div className="gift-ribbon-vertical" />
              <div className="gift-ribbon-horizontal" />

              <div className="gift-front-heart">
                <Heart fill="currentColor" size={25} />
              </div>
            </motion.div>

            {/* Message rising from the box */}
            <AnimatePresence>
              {opened && (
                <motion.div
                  className="gift-inner-message"
                  initial={{
                    opacity: 0,
                    y: 35,
                    scale: 0.65
                  }}
                  animate={{
                    opacity: 1,
                    y: -25,
                    scale: 1
                  }}
                  transition={{
                    delay: 0.65,
                    duration: 0.85,
                    type: 'spring',
                    stiffness: 85,
                    damping: 12
                  }}
                >
                  <Sparkles size={30} />
                  <span>For you ♡</span>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>

        {/* Instructions and revealed message */}
        <AnimatePresence mode="wait">

          {!opened ? (
            <motion.div
              key="closed"
              className="gift-instruction"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <p>There's a little something inside...</p>

              <motion.button
                className="unwrap-button"
                onClick={openGift}
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
              >
                <Gift size={17} />
                Open your gift
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              className="gift-revealed-message"
              initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                delay: 1.05,
                duration: 0.9,
                ease: 'easeOut'
              }}
            >
              <h2>A little something for</h2>

              <motion.h2
                className="favourite-text"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.25, duration: 0.7 }}
              >
                my favourite person. ♡
              </motion.h2>

              <p>
                You make even the simplest moments feel magical.
              </p>

              <motion.button
                className="continue-button"
                onClick={onContinue}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.96 }}
              >
                Let's make memories
                <ArrowRight size={17} />
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>

      </motion.div>

      <div className="gift-footer">
        made with <Heart size={12} fill="currentColor" /> just for you
      </div>

    </main>
  )
}
