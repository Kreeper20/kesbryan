import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { FocusBook } from '../../assets/Books/Imports'

const refreshPage = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
}

 const genres = [
  "Educational Books",
  "Children's Books",
  "Academic Titles",
  "Fiction",
  "Non-Fiction",
  "Religious & Inspirational",
  "General Interest",
];

export const PublishingFocus = () => {
    return (
        <section className="py-16 bg-cream">
            <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="order-first"
                    >
                        <img
                            src={FocusBook}
                            alt="Publishing Focus"
                            loading="lazy"
                            className="w-full h-auto rounded-lg shadow-sm hover:scale-101 transition-transform duration-500"
                        />
                    </motion.div>

                    <motion.div
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
                        className="text-left"
                    >
                        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                            <span className="text-xs font-mono text-gold">WHAT WE PUBLISH</span>
                        </motion.div>

                        <motion.h3 variants={fadeUp} className="text-3xl md:text-5xl font-semibold font-serif text-navy">
                            Our Publishing Focus
                        </motion.h3>

                        <motion.p variants={fadeUp} className="mt-4 text-sm md:text-lg text-navy/90">
                           We publish a wide range of books, including fiction, non‑fiction, educational materials, 
                           and children’s literature, covering genres and topics for every age and interest.
                        </motion.p>

                        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
                            {genres.map((genre) => (
                                <span
                                    key={genre}
                                    className="text-xs md:text-sm font-mono text-navy border border-navy/20 bg-white px-3 py-1.5 rounded-full"
                                >
                                    {genre}
                                </span>
                            ))}
                        </motion.div>

                        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-6">
                            <Link
                                to="/books"
                                onClick={refreshPage}
                                className="inline-flex duration-300 items-center gap-2 bg-navy text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors text-sm md:text-base"
                            >
                                View all titles
                                <ArrowRight size={16} />
                            </Link>
                            <Link
                                to="/submission"
                                onClick={refreshPage}
                                className="inline-flex duration-300 items-center gap-2 text-gold font-mono text-sm hover:text-gold-2 transition-colors"
                            >
                                Have another idea? Submit it
                                <ArrowRight size={16} />
                            </Link>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}