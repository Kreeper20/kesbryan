import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Titles } from '../Components/ui/Titles'
import { book, focus2, focus3, focus4 } from '../assets/Books/Imports'
import { BookTitles } from '../Components/utils/BookTitle'
import { PublishingFocus } from '../Components/Sections/PublishingFocus'
import { motion } from 'framer-motion'
import { ContactBoxes } from '../Components/ui/ContactBoxes'
import { PrintingFocus } from '../Components/Sections/PrintingFocus'
import { Helmet } from 'react-helmet-async'

export const Hero = () => {
    const fadeUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
    }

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

    return (

        <>
        <Helmet>
                <title>Printers & Publishers | Kesbryan Limited</title>
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta name="description" content="Kesbryan Limited publishes books and produces quality print work in Benin City, Edo State, for readers, schools, businesses, and events." />
        </Helmet>
            
            <motion.section
                id="Hero"
                className="relative overflow-hidden py-12 md:py-46 items-center bg-navy text-white"
                initial="initial"
                animate="animate"
                variants={stagger}
            >
                <div
                    className="absolute inset-0 z-0 opacity-50"
                    style={{
                        backgroundImage: 'var(--motif)',
                        backgroundSize: '46px 46px',
                        WebkitMaskImage: 'radial-gradient(120% 90% at 78% 18%, #000 0%, transparent 62%)',
                        maskImage: 'radial-gradient(120% 90% at 78% 18%, #000 0%, transparent 62%)',
                    }}
                />
                <motion.div
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 items-center md:gap-x-32 grid lg:grid-cols-2 mx-auto px-6 md:px-8 lg:px-24 xl:px-36 "
                >
                    <section>
                        <motion.div variants={fadeUp} className="flex items-center gap-3 mt-6 mb-6">
                            <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                            <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">PRINTERS & PUBLISHERS · EST. BENIN CITY</span>
                        </motion.div>
                        <motion.h1 variants={fadeUp} className="text-left text-4xl font-bold font-serif text-white md:text-6xl">
                            Nigerian stories & ideas, <br className="hidden" /> <span className="text-gold">printed and published to last.</span>
                        </motion.h1>
                        <motion.p variants={fadeUp} className="mt-3 font-sans text-gold-soft text-lg">
                            Kesbryan Limited is a printing and printing house in <br className="hidden " /> Benin City, Edo State,
                            producing books that inform, educate, and inspire, <br className="hidden " /> alongside quality print work for businesses, schools, and events.
                        </motion.p>

                        <motion.div variants={fadeUp} className=" mt-3 md:mt-6 space-y-3 space-x-3">
                            <Link to="/books" onClick={refreshPage} className="inline-block bg-navy group text-white px-6 py-3 rounded-md border-line-light border hover:bg-navy-3 duration-300 transition-colors">
                                Explore our books
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/submission" onClick={refreshPage} className="inline-block border border-line-light text-navy bg-white px-6 py-3 rounded-md hover:bg-white/70 duration-300 transition-colors">
                                Submit a manuscript
                            </Link>
                        </motion.div>

                        <motion.div variants={fadeUp} className="block w-full mt-6 h-0.5 bg-gold" />

                        <motion.div variants={fadeUp} className="mt-6 flex font-serif flex-wrap gap-6 md:gap-8 text-xs md:text-sm">

                            <div className="flex  flex-col">
                                <span className="text-gold font-mono">BASED IN</span>
                                <span className='text-xl sm:text-2xl xl:text-3xl mt-1'>Benin City</span>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-gold font-mono">FOUNDED IN</span>
                                <span className='text-xl sm:text-2xl xl:text-3xl mt-1'>2010</span>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-gold font-mono">For</span>
                                <span className='text-xl sm:text-2xl xl:text-3xl mt-1'>Readers & Schools</span>
                            </div>

                        </motion.div>
                    </section>
                    <aside className="order-first lg:order-last">

                        <motion.img
                            src={book}
                            alt="Books"
                            className="w-full max-w-md lg:max-w-lg xl:max-w-xl mx-auto h-auto rounded-lg shadow-sm hover:scale-101 transition-transform duration-450"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                        />

                    </aside>
                </motion.div>
            </motion.section>



            <section className="py-16 bg-cream-2">
                <div className="container mx-auto px-6 lg:px-24 xl:px-screen-2xl">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold-slate shrink-0"></span>
                        <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold-slate">FROM THE CATALOGUE</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-navy">Featured Titles</h2>
                    <p className="text-base sm:text-lg xl:text-xl text-navy/90">
                        A selection of books from our list
                    </p>
                    <Link to="/books" onClick={refreshPage} className="mt-4 inline-flex items-center gap-2 text-gold-slate font-mono text-sm hover:text-gold-2 transition-colors">
                        View all titles
                        <ArrowRight size={16} />
                    </Link>

                    <motion.div
                        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 2 }}
                    >
                        {[1, 4, 16, 20].map((index) => {
                            const book = BookTitles[index];
                            return (
                                <Titles
                                    key={index}
                                    title={book.title}
                                    description={book.description}
                                    author={book.author}
                                    image={book.image}
                                />
                            );
                        })}
                    </motion.div>

                </div>
            </section>

            
            <PrintingFocus images={[focus2, focus4, focus3]} />
            <PublishingFocus />

            <section className="py-16 bg-cream-2">
                <div className="container md:gap-x-32 items-center grid md:grid-cols-2 mx-auto px-6 md:[x] lg:px-24 xl:px-36">
                    <section>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold-slate shrink-0"></span>
                            <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold-slate">FOR AUTHORS</span>
                        </div>
                        <h2 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-navy leading-tight">
                            Have a manuscript? <br /> We'd like to read it.
                        </h2>
                        <p className="mt-3 font-sans text-sm sm:text-base text-navy lg:text-lg xl:text-xl">
                            Whether you write for children, classrooms, or general readers,<strong>
                                Kesbryan</strong> welcomes new work. Send us your manuscript or get in touch to start
                            a conversation about bringing your book to print.
                        </p>

                        <div className="mt-6 flex gap-1 text-gold-slate flex-wrap md:gap-2 text-[10px] md:text-xs">
                            <span className="bg-cream border border-gold-slate px-2 md:py-1 rounded-full">
                                CLEAR SUBMISSION PROCESS
                            </span>
                            <span className="bg-cream border border-gold-slate px-2 md:py-1 rounded-full">
                                EDITORIAL GUIDANCE
                            </span>
                            <span className="bg-cream border border-gold-slate px-2 md:py-1 rounded-full">
                                OPEN TO NEW VOICES
                            </span>
                        </div>

                        <motion.div variants={fadeUp} className=" mt-4 space-y-2 space-x-3 mb-6">
                            <Link to="/submission" onClick={refreshPage} className="inline-block border group border-line-light bg-navy  text-white px-6 py-3 rounded-md hover:bg-navy-3 duration-300 transition-colors text-sm sm:text-base">
                                Submit a manuscript
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/services" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 rounded-md hover:bg-white/70 duration-300 transition-colors text-sm sm:text-base">
                                Our Services
                            </Link>

                        </motion.div>


                    </section>



                    <aside className="order-last flex items-center justify-center md:order-last hover:scale-101 transition-transform duration-450">
                        <article className="w-full max-w-md">
                            <div className="h-full bg-navy p-6 md:p-12 rounded-lg shadow-sm hover:shadow-lg">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                                    <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">HOW IT WORKS</span>
                                </div>
                                <div className="text-white grid gap-6 grid-cols-2">
                                    <div className="text-left">
                                        <span className="block text-gold font-mono">01</span>
                                        <h3 className="text-base sm:text-lg xl:text-xl font-semibold font-serif">Prepare</h3>
                                        <p className="text-sm text-white/90">Polish your manuscript and a short synopsis.</p>
                                    </div>
                                    <div className="text-left">
                                        <span className="block text-gold font-mono">02</span>
                                        <h3 className="text-base sm:text-lg xl:text-xl font-semibold font-serif">Submit</h3>
                                        <p className="text-sm text-white/90">Send your manuscript to our <br className="hidden md:block" /> editorial team.</p>
                                    </div>
                                    <div className="text-left">
                                        <span className="block text-gold font-mono">03</span>
                                        <h3 className="text-base sm:text-lg xl:text-xl font-semibold font-serif">Review</h3>
                                        <p className="text-sm text-white/90">Our editors will review your submission.</p>
                                    </div>
                                    <div className="text-left">
                                        <span className="block text-gold font-mono">04</span>
                                        <h3 className="text-base sm:text-lg xl:text-xl font-semibold font-serif">Publish</h3>
                                        <p className="text-sm text-white/90">If accepted, we will work with you to publish your book.</p>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </aside>

                </div>
            </section>



            <section className="py-12 md:py-18  bg-navy  text-white">
                <div className="container items-center md:gap-x-32 grid md:grid-cols-2 mx-auto px-6 md:[x] lg:px-24 xl:px-36">
                    <section>

                        <div className="flex items-center gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                            <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">FOR SCHOOLS & INSTITUTIONS</span>
                        </div>
                        <h2 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-white leading-tight">
                            Supporting education across Nigeria.
                        </h2>
                        <p className=" font-sans text-sm sm:text-base lg:text-lg xl:text-xl text-white">
                            We work with schools and institutions on curriculum supply, <br className="hidden md:block" /> educational materials, and bulk orders. <br className="" />  Tell us what you need and our team will respond.                        </p>

                        <motion.div variants={fadeUp} className=" mt-3 space-y-3 space-x-3">
                            <Link to="/contact" onClick={refreshPage} className="inline-block border group border-line-light bg-navy  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors text-sm sm:text-base duration-300">
                                Make an enquiry
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/services" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 rounded-md hover:bg-white/70 transition-colors text-sm sm:text-base duration-300">
                                Trade & Bulk Orders
                            </Link>

                        </motion.div>

                    </section>

                    <aside className="order-first md:order-first">
                        <article>
                            <div className="text-gold-2 flex gap-4 md:gap-6 md:grid-cols-3 flex-wrap">
                                <div>
                                    <h3 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif">
                                        Schools
                                    </h3>
                                    <p className="text-gold-soft text-sm sm:text-base">
                                        Curriculum & supply
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif">
                                        Institutions
                                    </h3>
                                    <p className="text-gold-soft text-sm sm:text-base">
                                        Educational materials/partnerships
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif">
                                        Bulk
                                    </h3>
                                    <p className="text-gold-soft text-sm sm:text-base">
                                        Orders & distribution
                                    </p>
                                </div>
                            </div>

                            <div className="h-3 mt-6 mb-6 w-full opacity-70 bg-[radial-gradient(circle,var(--color-gold-2)_2px,transparent_2px)] bg-size-[25px] bg-repeat-x" />

                        </article>
                    </aside>
                </div>

            </section>
            <section className="py-16 bg-cream-2">
                <div className="container mx-auto px-6 md:[x] lg:px-24 xl:px-36">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold-slate shrink-0"></span>
                        <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold-slate uppercase">get in touch</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-navy">Contact Kesbryan</h2>

                    <Link to="/contact" onClick={refreshPage} className="mt-4 inline-flex items-center gap-2 text-gold-slate font-mono text-sm duration-300 hover:text-gold-2 transition-colors">
                        Contact
                        <ArrowRight size={16} />
                    </Link>
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                >
                    <ContactBoxes />
                </motion.div>

            </section>


        </>
    )
}