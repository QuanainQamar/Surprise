
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Mail,
  Sparkles,
  Gift,
  ArrowRight
} from 'lucide-react'

export default function LetterScene({ onContinueToFinale }) {
  const [opened, setOpened] = useState(false)
  const [showSurprise, setShowSurprise] = useState(false)

  return (
    <main className="letter-scene">

      <motion.div
        className="letter-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <p className="letter-eyebrow">
          <Sparkles size={14} />
          SOMETHING FROM MY HEART
          <Sparkles size={14} />
        </p>

        <h1 className="letter-heading">
          A little letter
          <br />
          <span>for you.</span>
        </h1>

        <p className="letter-intro">
          There's something I've been wanting to tell you...
        </p>

        {/* ENVELOPE */}

        <div className="envelope-area">
          <motion.div
            className="envelope"
            onClick={() => setOpened(true)}
            whileHover={!opened ? { y: -8, scale: 1.03 } : {}}
            whileTap={!opened ? { scale: 0.97 } : {}}
          >

            <div className="envelope-back" />

            <motion.div
              className="letter-paper"
              initial={false}
              animate={opened
                ? { y: -155, opacity: 1 }
                : { y: 0, opacity: 0 }
              }
              transition={{
                duration: 1,
                delay: opened ? 0.5 : 0,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <Mail size={23} />
              <span>A letter for my favourite girl</span>
            </motion.div>

            <div className="envelope-front">
              <div className="envelope-triangle" />
            </div>

            <motion.div
              className="envelope-flap"
              animate={opened
                ? { rotateX: 180 }
                : { rotateX: 0 }
              }
              transition={{ duration: 0.7 }}
            />

            <motion.div
              className="wax-seal"
              animate={opened
                ? { opacity: 0, scale: 0.5 }
                : { opacity: 1, scale: 1 }
              }
              transition={{ duration: 0.3 }}
            >
              <Heart size={23} fill="currentColor" />
            </motion.div>

          </motion.div>
        </div>

        {!opened && (
          <motion.button
            className="open-letter-button"
            onClick={() => setOpened(true)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <Mail size={17} />
            Open my letter
          </motion.button>
        )}

        {/* LOVE LETTER */}

        <AnimatePresence>
          {opened && (
            <motion.article
              className="love-letter"
              initial={{ opacity: 0, y: 45, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.7 }}
            >

              <div className="letter-top-decoration">
                <Heart size={20} fill="currentColor" />
              </div>

              <h2>Hey, Pretty Girl, ♡</h2>

              <p>
                So... remember <strong>6 January 2024?</strong>
              </p>

              <p>
                Just another day on Instagram, until one random
                message from me somehow turned into one of my
                favourite stories. And honestly, who knew that me
                sliding into your DMs would turn out to be such a
                good decision? Not bad for my texting skills, right? ;)
              </p>

              <p>
                I still think it's funny that I was the one who
                messaged first, and then I was also the one who
                gathered the courage to propose. Clearly, I knew
                what I wanted. Good decision-making has always
                been my thing. 😂
              </p>

              <p>
                But jokes aside, I'm really glad I found you.
              </p>

              <p>
                I love your little habits, your expressions, the
                way you make me smile, and all those random
                conversations that somehow become the best part
                of my day.
              </p>

              <p>
                You're beautiful, you're special, and yes, you
                can be a little annoying sometimes... but
                unfortunately for you, I'm not planning on
                going anywhere. ❤️
              </p>

              <p>
                On your birthday, I just want you to know that
                I hope life gives you every beautiful thing you
                deserve. Keep smiling, keep being your wonderful
                self, and never stop being the girl who stole my
                attention with one Instagram conversation.
              </p>

              <h3>Happy Birthday, my favourite girl.</h3>

              <p>
                And just so we're clear: if I had to go back to
                6 January 2024, I'd send that first message all
                over again.
              </p>

              <div className="letter-signature">
                Yours,
                <span>Your favourite notification. ♡</span>
              </div>

              <div className="letter-bottom-heart">
                <Heart size={19} fill="currentColor" />
              </div>

              {/* FINAL SURPRISE */}

              {!showSurprise && (
                <motion.button
                  className="surprise-button"
                  onClick={() => setShowSurprise(true)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Gift size={17} />
                  One last thing...
                </motion.button>
              )}

              <AnimatePresence>
                {showSurprise && (
                  <motion.div
                    className="final-surprise"
                    initial={{ opacity: 0, y: 25, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, type: 'spring' }}
                  >

                    <Sparkles size={27} />

                    <h3>
                      P.S. You thought that was all? ;)
                    </h3>

                    <p>
                      Congratulations! You've officially won
                      unlimited hugs, endless teasing, and a
                      lifetime supply of me annoying you.
                    </p>

                    <p className="surprise-highlight">
                      No returns. No exchanges. You're stuck with me. 😂❤️
                    </p>

                    <div className="surprise-hearts">
                      <Heart fill="currentColor" />
                      <Heart fill="currentColor" />
                      <Heart fill="currentColor" />
                    </div>

                    <span>Happy Birthday, Princess! ♡</span>

                    {/* GO TO BIRTHDAY FINALE */}

                    <motion.button
                      className="finale-continue-button"
                      onClick={onContinueToFinale}
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Sparkles size={17} />
                      One more surprise
                      <ArrowRight size={17} />
                    </motion.button>

                  </motion.div>
                )}
              </AnimatePresence>

            </motion.article>
          )}
        </AnimatePresence>

      </motion.div>
    </main>
  )
}
