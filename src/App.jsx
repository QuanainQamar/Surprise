
import { useState, useRef } from 'react'
import {
  motion,
  useAnimationControls,
  AnimatePresence
} from 'framer-motion'

import { Pause, Play } from 'lucide-react'

import GiftReveal from './components/GiftReveal'
import MemoriesScene from './components/MemoriesScene'
import LetterScene from './components/LetterScene'
import BirthdayFinale from './components/BirthdayFinale'

import './App.css'

// =================================
// HEART SVG
// =================================

function HeartShape() {
  return (
    <svg
      viewBox="0 0 200 190"
      className="big-heart-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="largeGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#ffb5ce" />
          <stop offset="45%" stopColor="#f34f91" />
          <stop offset="100%" stopColor="#bd145d" />
        </linearGradient>

        <linearGradient
          id="largeShine"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity=".8" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M100 178 C82 159 12 108 12 57 C12 10 69 -8 100 34 C131 -8 188 10 188 57 C188 108 118 159 100 178Z"
        fill="url(#largeGradient)"
      />

      <path
        d="M100 178 C82 159 12 108 12 57 C12 10 69 -8 100 34 C131 -8 188 10 188 57 C188 108 118 159 100 178Z"
        fill="url(#largeShine)"
      />

      <ellipse
        cx="62"
        cy="39"
        rx="19"
        ry="9"
        fill="white"
        opacity=".7"
        transform="rotate(-28 62 39)"
      />
    </svg>
  )
}

// =================================
// HEART PROJECTILE
// =================================

function HeartProjectile() {
  return (
    <svg
      className="projectile-heart"
      viewBox="0 0 40 36"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="projectileHeartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffbfd2" />
          <stop offset="55%" stopColor="#f36598" />
          <stop offset="100%" stopColor="#cf326f" />
        </linearGradient>
      </defs>
      <path
        d="M20 33 C16 29 3 21 3 12 C3 4 12 1 20 9 C28 1 37 4 37 12 C37 21 24 29 20 33Z"
        fill="url(#projectileHeartGradient)"
        stroke="#fff1f5"
        strokeWidth="1.5"
      />
      <ellipse
        cx="13"
        cy="10"
        rx="3.5"
        ry="2"
        fill="white"
        opacity=".75"
        transform="rotate(-28 13 10)"
      />
    </svg>
  )
}

// =================================
// MUSIC PLAYER
// =================================

function MusicPlayer({ playing, onToggle, large = false }) {
  return (
    <motion.button
      className={
        large
          ? 'landing-music-player'
          : 'floating-music-player'
      }
      onClick={onToggle}
      whileHover={{ scale: 1.04, y: -3 }}
      whileTap={{ scale: 0.96 }}
      aria-label={playing ? 'Pause music' : 'Play music'}
    >
      <span className="music-icon">
        {playing
          ? <Pause size={large ? 23 : 17} />
          : <Play size={large ? 23 : 17} />}
      </span>

      <span className="music-player-text">
        <strong>
          {playing
            ? 'OUR LITTLE SOUNDTRACK'
            : 'A SONG FOR YOU'}
        </strong>

        <small>
          {playing
            ? 'Playing something special...'
            : 'Tap to play our song'}
        </small>
      </span>

      <span
        className={`music-visualizer ${
          playing ? 'is-playing' : ''
        }`}
      >
        {[1, 2, 3, 4, 5].map((bar) => (
          <span key={bar} />
        ))}
      </span>
    </motion.button>
  )
}

// =================================
// SCENE 1 - OPENING
// =================================

function OpeningScene({
  onGift,
  musicPlaying,
  onToggleMusic
}) {
  const [pull, setPull] = useState({ x: 0, y: 0 })

  // Elastic band coordinates
  const bandX = 50 + pull.x
  const bandY = 37 + pull.y

  const leftControlX = 17 + (bandX - 17) * 0.45
  const leftControlY = 12 + (bandY - 12) * 0.45

  const rightControlX = 83 + (bandX - 83) * 0.45
  const rightControlY = 12 + (bandY - 12) * 0.45

  const heartRef = useRef(null)
  const projectileRef = useRef(null)

  const projectileControls = useAnimationControls()
  const impactControls = useAnimationControls()
  const slingshotControls = useAnimationControls()

  // Track projectile movement and stretch the elastic
  const handleDrag = (_, info) => {
    setPull({
      x: info.offset.x,
      y: info.offset.y
    })
  }

  // Launch the projectile towards the large heart
  const handleRelease = async (_, info) => {
    const distance = Math.hypot(
      info.offset.x,
      info.offset.y
    )

    const heart = heartRef.current
    const projectile = projectileRef.current

    if (!heart || !projectile) return

    // A small pull returns the projectile to its starting position
    if (distance < 30) {
      await projectileControls.start({
        x: 0,
        y: 0,
        opacity: 1,
        transition: {
          type: 'spring',
          stiffness: 220,
          damping: 18
        }
      })

      setPull({ x: 0, y: 0 })
      return
    }

    // Measure actual screen positions
    const heartRect = heart.getBoundingClientRect()
    const projectileRect = projectile.getBoundingClientRect()

    const heartCenterX =
      heartRect.left + heartRect.width / 2

    const heartCenterY =
      heartRect.top + heartRect.height / 2

    const projectileCenterX =
      projectileRect.left + projectileRect.width / 2

    const projectileCenterY =
      projectileRect.top + projectileRect.height / 2

    // Calculate the projectile's flight distance
    const dx = heartCenterX - projectileCenterX
    const dy = heartCenterY - projectileCenterY

    const startX = info.offset.x
    const startY = info.offset.y

    // Release elastic tension
    setPull({ x: 0, y: 0 })

    // Slingshot recoil and spring-back
    slingshotControls.start({
      x: [0, -4, 2, 0],
      rotate: [0, -2, 1, 0],
      transition: {
        duration: 0.42,
        times: [0, 0.25, 0.6, 1],
        ease: 'easeOut'
      }
    })

    // Projectile flight animation
    await projectileControls.start({
      x: startX + dx,
      y: startY + dy,
      opacity: [1, 1, 0],
      scale: [1, 0.95, 0.7],
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1]
      }
    })

    // Heart impact
    await impactControls.start({
      scale: [1, 1.3, 0.9, 1.12, 1],
      rotate: [0, -10, 10, -5, 0],
      transition: {
        duration: 0.65,
        ease: 'easeInOut'
      }
    })

    onGift()
  }

  return (
    <main className="opening-screen">
      <div className="intro">

        <p className="subtitle">
          A little something for someone special
        </p>

        <h1>
          Hey, <span>Beautiful.</span>
        </h1>

        <p className="description">
          I made this little corner of the internet just for you.
        </p>

        {/* MUSIC */}

        <motion.div
          className="landing-music-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.8
          }}
        >
          <p className="music-intro">
            ♡ FIRST, A LITTLE MUSIC ♡
          </p>

          <MusicPlayer
            large
            playing={musicPlaying}
            onToggle={onToggleMusic}
          />

          <p className="music-headphone-note">
            Best experienced with headphones
          </p>
        </motion.div>

        {/* HEART */}

        <div className="heart-stage">
          <motion.div
            ref={heartRef}
            className="big-heart-wrapper"
            animate={impactControls}
          >
            <motion.div
              className="heart-float"
              animate={{
                y: [0, -12, 0],
                rotate: [0, 2, 0, -2, 0]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <HeartShape />
            </motion.div>
          </motion.div>
        </div>

        {/* SLINGSHOT */}

        <div className="slingshot">

          <motion.svg
            viewBox="0 0 100 130"
            className="slingshot-svg"
            animate={slingshotControls}
            style={{
              transformOrigin: '50% 100%'
            }}
          >
            {/* Wooden handle */}

            <path
              d="M50 58 L50 119"
              stroke="#76503c"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
            />

            {/* Left arm */}

            <path
              d="M50 63 Q37 38 17 12"
              stroke="#76503c"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />

            {/* Right arm */}

            <path
              d="M50 63 Q66 37 83 12"
              stroke="#76503c"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />

            {/* Left elastic */}

            <path
              d={`M17 12 C ${leftControlX} ${leftControlY} ${bandX - 8} ${bandY} ${bandX} ${bandY}`}
              stroke="#bd8e77"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Right elastic */}

            <path
              d={`M83 12 C ${rightControlX} ${rightControlY} ${bandX + 8} ${bandY} ${bandX} ${bandY}`}
              stroke="#bd8e77"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />

          </motion.svg>

          {/* DRAGGABLE HEART */}

          <motion.div
            ref={projectileRef}
            className="projectile"
            initial={{
              x: 0,
              y: 0,
              opacity: 1
            }}
            animate={projectileControls}
            drag
            dragMomentum={false}
            dragElastic={0}
            dragConstraints={{
              left: -150,
              right: 100,
              top: -160,
              bottom: 70
            }}
            onDrag={handleDrag}
            onDragEnd={handleRelease}
            whileDrag={{
              scale: 1.08
            }}
            style={{
              zIndex: 10
            }}
          >
            <HeartProjectile />
          </motion.div>

        </div>

        <p className="hint">
          Pull the little heart and let go...
        </p>

      </div>
    </main>
  )
}

// =================================
// MAIN APP
// =================================

export default function App() {
  const [scene, setScene] = useState('opening')
  const [showGift, setShowGift] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)

  const audioRef = useRef(null)

  // Music toggle
  const toggleMusic = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (musicPlaying) {
      audio.pause()
    } else {
      try {
        await audio.play()
      } catch (error) {
        console.error(
          'Unable to play music:',
          error
        )
      }
    }
  }

  // Move to gift scene
  const openGiftScene = () => {
    setShowGift(true)

    setTimeout(() => {
      setScene('gift')
    }, 450)
  }

  return (
    <>
      {/* Single audio element */}

      <audio
        ref={audioRef}
        src="/music/birthday-track.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* Music player for later scenes */}

      {scene !== 'opening' && (
        <MusicPlayer
          playing={musicPlaying}
          onToggle={toggleMusic}
        />
      )}

      <AnimatePresence mode="wait">

        {/* OPENING */}

        {scene === 'opening' && (
          <motion.div
            key="opening"
            initial={{ opacity: 1 }}
            animate={{
              opacity: showGift ? 0 : 1
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <OpeningScene
              onGift={openGiftScene}
              musicPlaying={musicPlaying}
              onToggleMusic={toggleMusic}
            />
          </motion.div>
        )}

        {/* GIFT */}

        {scene === 'gift' && (
          <motion.div
            key="gift"
            initial={{
              opacity: 0,
              scale: 0.97
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
          >
            <GiftReveal
              onContinue={() => setScene('memories')}
            />
          </motion.div>
        )}

        {/* MEMORIES */}

        {scene === 'memories' && (
          <motion.div
            key="memories"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <MemoriesScene
              onContinue={() => setScene('letter')}
            />
          </motion.div>
        )}

        {/* LETTER */}

        {scene === 'letter' && (
          <motion.div
            key="letter"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <LetterScene
              onContinueToFinale={() => setScene('finale')}
            />
          </motion.div>
        )}

        {/* FINALE */}

        {scene === 'finale' && (
          <motion.div
            key="finale"
            initial={{
              opacity: 0,
              scale: 0.97
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <BirthdayFinale />
          </motion.div>
        )}

      </AnimatePresence>
    </>
  )
}
