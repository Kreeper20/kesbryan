import { Titles } from "../Components/ui/Titles"
import  { BookTitles } from "../Components/utils/BookTitle"
import { Link } from '@tanstack/react-router'
import { motion } from "framer-motion"
import { Helmet } from "react-helmet-async";


const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
};

const stagger = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.12,
        },
    },
}
const refreshPage = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};



export const Books = () => {
    return (
        <>
        <Helmet>
                <title>Our Books | Kesbryan Limited</title>
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta name="description" content="Explore Kesbryan Limited's collection of published works across various genres and categories. Discover educational, children's, academic, fiction, non-fiction, religious, and general interest books." />
        </Helmet>
            <motion.section
                initial="initial"
                animate="animate"
                variants={stagger}
                id="Hero" className="relative overflow-hidden py-12 md:py-32 items-center bg-navy text-white">
                <div
                    className="absolute inset-0 z-0 opacity-50"
                    style={{
                        backgroundImage: 'var(--motif)',
                        backgroundSize: '46px 46px',
                        WebkitMaskImage: 'radial-gradient(120% 90% at 78% 18%, #000 0%, transparent 80%)',
                        maskImage: 'radial-gradient(120% 90% at 78% 18%, #000 0%, transparent 80%)',
                    }}
                />
                <motion.div className="relative z-10 container items-center md:gap-x-32 mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                    <motion.section variants={stagger}>
                        <div className="flex w-full gap-2 text-gold-soft group font-mono text-[10px] mb-4 md:mb-7">
                            <a href="/" className="">
                                <span className="group-hover:text-gold">HOME</span>
                            </a>
                            <span className="text-gold-soft/70">/</span>
                            <span className="text-gold">BOOKS</span>
                        </div>

                        <motion.div variants={fadeUp} className="flex items-center text-left justify-start gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold uppercase mb-">the catalogue</span>
                        </motion.div>
                        <motion.h3 variants={fadeUp} className="text-3xl font-semibold font-serif text-white md:text-5xl">Our Books</motion.h3>
                        <motion.p variants={fadeUp} className=" text-sm md:text-lg text-gold-soft">
                            Explore our collection of published works across various genres and categories.

                        </motion.p>
                    </motion.section>
                </motion.div>
            </motion.section>

            <section className="py-16 bg-cream">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}

                    className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-left items-center ">
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {BookTitles.map((title, index) => (
                            <Titles key={index} title={title.title} description={title.description} author={title.author} image={title.image} />
                        ))}
                    </div>


                </motion.div>
            </section>

            <section className="py-16 bg-navy">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-center items-center ">
                    <h3 className="text-3xl font-semibold font-serif text-white md:text-5xl">Want your book published?</h3>
                    <p className=" text-sm md:text-lg text-gold-soft mt-2">
                        We're always reading new manuscripts from Nigerian and international authors.</p>


                    <div className=" mt-3 space-y-2 md:space-y-0 md:flex md:justify-center md:gap-4">
                        <Link to="/submission" onClick={refreshPage} className="inline-block border group border-line-light bg-navy w-2xs  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors">
                            Submit a Manuscript
                        </Link>
                        <Link to="/contact" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 w-2xs rounded-md hover:bg-white/70 transition-colors">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

        </>
    )
}    