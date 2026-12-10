
import { motion } from 'framer-motion'
import { Heart, Sparkles, ArrowRight } from 'lucide-react'

const memories = [
  {
    image: '/memories/her-01.webp',
    caption: 'That smile of yours...',
    note: 'One of my favourite views in the world.',
    rotate: '-3deg'
  },
  {
    image: '/memories/her-02.webp',
    caption: 'Even your silly moments.',
    note: 'Every version of you is my favourite.',
    rotate: '2deg'
  },
  {
    image: '/memories/her-03.webp',
    caption: 'My favourite kind of pretty.',
    note: 'I could look at this picture a hundred times.',
    rotate: '-2deg'
  },
  {
    image: '/memories/her-04.webp',
    caption: 'Simply unforgettable.',
    note: 'There is something special about you.',
    rotate: '3deg'
  },
  {
    image: '/memories/her-05.webp',
    caption: 'My beautiful girl.',
    note: 'And yes, I am always going to admire you.',
    rotate: '-3deg'
  },
  {
    image: '/memories/her-06.webp',
    caption: 'Pretty without even trying.',
    note: 'You make ordinary moments look beautiful.',
    rotate: '2deg'
  }
]

export default function MemoriesScene({ onContinue }) {
  return (
    <main className="memories-scene">

      {/* HEADER */}

      <motion.header
        className="memories-header"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="memories-eyebrow">
          <Sparkles size={14} />
          A COLLECTION OF LITTLE MOMENTS
          <Sparkles size={14} />
        </p>

        <h1>
          Our little <span>world.</span>
        </h1>

        <p className="memories-intro">
          A few pictures, a thousand feelings,
          and one person who makes everything brighter.
        </p>
      </motion.header>

      {/* INDIVIDUAL MEMORIES */}

      <section className="memory-grid">
        {memories.map((memory, index) => (
          <motion.article
            className="polaroid"
            key={memory.image}
            initial={{ opacity: 0, y: 45, rotate: 0 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: memory.rotate
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: (index % 3) * 0.12
            }}
            whileHover={{
              y: -8,
              rotate: 0,
              scale: 1.03
            }}
          >
            <div className="polaroid-photo">
              <img
                src={memory.image}
                alt={memory.caption}
              />
            </div>

            <div className="polaroid-caption">
              <h3>{memory.caption}</h3>
              <p>{memory.note}</p>
            </div>

            <Heart
              className="polaroid-heart"
              size={15}
              fill="currentColor"
            />
          </motion.article>
        ))}
      </section>

      {/* OUR COUPLE MEMORY */}

      <motion.section
        className="couple-memory"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
      >
        <p className="couple-eyebrow">
          AND THEN THERE'S US ♡
        </p>

        <h2>
          My favourite place
          <br />
          is <span>with you.</span>
        </h2>

        <div className="couple-photo-frame">
          <img
            src="/memories/us-together.webp"
            alt="A memory of us together"
          />

          <div className="couple-photo-label">
            <Heart size={15} fill="currentColor" />
            Us, being us.
          </div>
        </div>

        <p className="couple-note">
          Different expressions, silly faces, endless smiles.
          I wouldn't trade these little moments for anything.
        </p>
      </motion.section>

      {/* MEMORIES ENDING */}

      <motion.footer
        className="memories-ending"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Heart size={24} fill="currentColor" />

        <h2>
          And this is just the beginning...
        </h2>

        <p>
          Here's to all the memories we've made,
          and all the beautiful ones still waiting for us.
        </p>

        <span>With all my love ♡</span>

        {/* GO TO LOVE LETTER */}

        <button
          className="continue-button"
          onClick={onContinue}
        >
          A little letter for you
          <ArrowRight size={17} />
        </button>

      </motion.footer>

    </main>
  )
}
