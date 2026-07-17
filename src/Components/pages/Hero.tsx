import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Titles } from '../ui/Titles'
import { book } from '../../assets/Books/Imports'
import { BookTitles } from '../../utils/BookTitle'
import { Focusboxes } from '../ui/Focusboxes'
import { motion } from 'framer-motion'
import { ContactBoxes } from '../ui/ContactBoxes'
import { focusBoxesData } from '../../utils/FocusBoxesData'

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
                    className="relative z-10 items-center md:gap-x-32 grid lg:grid-cols-2 mx-auto px-6 md:px-16 lg:px-24 xl:px-36 "
                >
                    <section>
                        <motion.div variants={fadeUp} className="flex items-center gap-3 mt-6 mb-6">
                            <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                            <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">PUBLISHERS & PRINTERS · EST. BENIN CITY</span>
                        </motion.div>
                        <motion.h1 variants={fadeUp} className="text-left text-4xl font-bold font-serif text-white md:text-6xl">
                            Nigerian stories & ideas, <br className="hidden" /> <span className="text-gold">published and printed to last.</span>
                        </motion.h1>
                        <motion.p variants={fadeUp} className="mt-3 font-sans text-gold-soft text-lg">
                            Kesbryan Limited is a publishing and printing house in <br className="hidden " /> Benin City, Edo State,
                            producing books that inform, educate, and inspire, <br className="hidden " /> alongside quality print work for businesses, schools, and events.
                        </motion.p>

                        <motion.div variants={fadeUp} className=" mt-3 md:mt-6 space-y-3 space-x-3">
                            <Link to="/Books" onClick={refreshPage} className="inline-block bg-navy group text-white px-6 py-3 rounded-md border-line-light border hover:bg-navy-3 transition-colors">
                                Explore our books
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Submission" onClick={refreshPage} className="inline-block border border-line-light text-navy bg-white px-6 py-3 rounded-md hover:bg-white/70 transition-colors">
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
                            className="w-full max-w-md lg:max-w-lg xl:max-w-xl mx-auto h-auto rounded-lg shadow-sm"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                        />

                    </aside>
                </motion.div>
            </motion.section>



            <section className="py-16 bg-cream-2">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-screen-2xl">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                        <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">FROM THE CATALOGUE</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-navy">Featured Titles</h2>
                    <p className="text-base sm:text-lg xl:text-xl text-navy/90">
                        A selection of books from our list
                    </p>
                    <Link to="/Books" onClick={refreshPage} className="mt-4 inline-flex items-center gap-2 text-gold font-mono text-sm hover:text-gold-2 transition-colors">
                        View all titles
                        <ArrowRight size={16} />
                    </Link>

                    <motion.div
                        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 2 }}
                    >
                        {[1, 4, 13, 15].map((index) => {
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

            <section className="py-16 bg-navy">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                    <div className="flex items-center justify-center text-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                        <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">WHAT WE DO</span>
                    </div>
                    <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-white">We publish. We print.</h2>
                    <p className="mt-3 text-center text-sm sm:text-base lg:text-lg xl:text-xl text-white max-w-3xl mx-auto">
                        Kesbryan Limited brings your manuscripts, business cards, banners, brochures, and school materials to print, one team, one standard, from first draft or design to finished copies in your hands.                    </p>



                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link to="/Books" onClick={refreshPage} className="inline-block bg-navy group text-white px-6 py-3 rounded-md border-line-light border hover:bg-navy-3 transition-colors text-sm lg:text-xl sm:text-base">
                            Explore our books
                            <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                        </Link>
                        <Link to="/Services" onClick={refreshPage} className="inline-block border border-line-light text-navy bg-white px-6 py-3 rounded-md hover:bg-white/70 transition-colors text-sm lg:text-xl sm:text-base">
                            Explore Services
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-cream">
                <div className="container mx-auto  px-6 md:px-6 text-center">
                    <div className="flex items-center text-center justify-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                        <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">WHAT WE PUBLISH</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-navy">Our Publishing Focus</h3>
                    <p className="mt-4 text-sm sm:text-base lg:text-lg xl:text-xl text-navy/90">
                        We publish a wide range of books, including fiction, non-fiction, educational materials, and children's literature.<br className="hidden md:block" /> Our titles cover various genres and topics, catering to diverse interests and age groups.
                    </p>

                    <motion.div
                        className="mt-3 grid md:grid-cols-2 lg:grid-cols-4 justify-evenly md:gap-6 gap-4"
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true, amount: 0.18 }}
                        variants={stagger}
                    >
                        {focusBoxesData.map((box) => (
                            <Focusboxes
                                key={box.num}
                                num={box.num}
                                title={box.title}
                                description={box.description}
                            />
                        ))}

                        <div className="h-full flex flex-col text-left relative overflow-hidden shadow-sm rounded-lg bg-navy-3 p-6 hover:shadow-lg before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-gold before:-translate-y-full before:transition-transform before:duration-300 before:ease-out hover:before:translate-y-0">
                            <div className="h-full flex flex-col">
                                <h6 className="text-gold font-mono">08</h6>
                                <h3 className="text-lg sm:text-xl xl:text-2xl font-semibold text-white font-serif mb-1">Have another idea?</h3>
                                <p className="text-gold-soft line-clamp-3">We welcome new and innovative concepts that align with our publishing mission.</p>

                                <Link to="/Submission" onClick={refreshPage} className="mt-4 inline-flex items-center gap-2 text-gold font-mono text-sm hover:text-gold-2 transition-colors">
                                    Submit Your Ideas
                                    <ArrowRight size={16} />
                                </Link>

                            </div>
                        </div>

                    </motion.div>
                </div>
            </section>

            <section className="py-16 bg-cream-2">
                <div className="container md:gap-x-32 items-center grid md:grid-cols-2 mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                    <section>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                            <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">FOR AUTHORS</span>
                        </div>
                        <h1 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-navy leading-tight">
                            Have a manuscript? <br /> We'd like to read it.
                        </h1>
                        <p className="mt-3 font-sans text-sm sm:text-base text-navy lg:text-lg xl:text-xl">
                            Whether you write for children, classrooms, or general readers,<strong>
                                Kesbryan</strong> welcomes new work. Send us your manuscript or get in touch to start
                            a conversation about bringing your book to print.
                        </p>

                        <div className="mt-6 flex gap-1 text-gold flex-wrap md:gap-2 text-[10px] md:text-xs">
                            <h6 className="bg-cream border border-gold px-2 md:py-1 rounded-full">
                                CLEAR SUBMISSION PROCESS
                            </h6>
                            <h6 className="bg-cream border border-gold px-2 md:py-1 rounded-full">
                                EDITORIAL GUIDANCE
                            </h6>
                            <h6 className="bg-cream border border-gold px-2 md:py-1 rounded-full">
                                OPEN TO NEW VOICES
                            </h6>
                        </div>

                        <motion.div variants={fadeUp} className=" mt-4 space-y-2 space-x-3 mb-6">
                            <Link to="/Submission" onClick={refreshPage} className="inline-block border group border-line-light bg-navy  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors text-sm sm:text-base">
                                Submit a manuscript
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Services" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 rounded-md hover:bg-white/70 transition-colors text-sm sm:text-base">
                                Our Services
                            </Link>

                        </motion.div>

                    </section>

                    <aside className="order-last flex items-center justify-center md:order-last">
                        <article className="w-full max-w-md">
                            <div className="h-full bg-navy p-6 md:p-12 rounded-lg shadow-sm hover:shadow-lg">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                                    <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">HOW IT WORKS</span>
                                </div>
                                <div className="text-white grid gap-6 grid-cols-2">
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">01</h6>
                                        <h3 className="text-base sm:text-lg xl:text-xl font-semibold font-serif">Prepare</h3>
                                        <p className="text-sm text-white/90">Polish your manuscript and a short synopsis.</p>
                                    </div>
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">02</h6>
                                        <h3 className="text-base sm:text-lg xl:text-xl font-semibold font-serif">Submit</h3>
                                        <p className="text-sm text-white/90">Send your manuscript to our <br className="hidden md:block" /> editorial team.</p>
                                    </div>
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">03</h6>
                                        <h3 className="text-base sm:text-lg xl:text-xl font-semibold font-serif">Review</h3>
                                        <p className="text-sm text-white/90">Our editors will review your submission.</p>
                                    </div>
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">04</h6>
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
                <div className="container items-center md:gap-x-32 grid md:grid-cols-2 mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                    <section>

                        <div className="flex items-center gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                            <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">FOR SCHOOLS & INSTITUTIONS</span>
                        </div>
                        <h1 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-white leading-tight">
                            Supporting education across Nigeria.
                        </h1>
                        <p className="mt-3 font-sans text-sm sm:text-base lg:text-lg xl:text-xl text-white">
                            We work with schools and institutions on curriculum supply, <br className="hidden md:block" /> educational materials, and bulk orders. <br className="" />  Tell us what you need and our team will respond.                        </p>

                        <motion.div variants={fadeUp} className=" mt-3 space-y-3 space-x-3">
                            <Link to="/Contact" onClick={refreshPage} className="inline-block border group border-line-light bg-navy  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors text-sm sm:text-base">
                                Make an enquiry
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Services" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 rounded-md hover:bg-white/70 transition-colors text-sm sm:text-base">
                                Trade & Bulk Orders
                            </Link>

                        </motion.div>

                    </section>

                    <aside className="order-first md:order-first">
                        <article>
                            <div className="text-gold-2 flex gap-4 md:gap-6 md:grid-cols-3 flex-wrap">
                                <div>
                                    <h1 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif">
                                        Schools
                                    </h1>
                                    <h6 className="text-gold-soft text-sm sm:text-base">
                                        Curriculum & supply
                                    </h6>
                                </div>
                                <div>
                                    <h1 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif">
                                        Institutions
                                    </h1>
                                    <h6 className="text-gold-soft text-sm sm:text-base">
                                        Educational materials/partnerships
                                    </h6>
                                </div>
                                <div>
                                    <h1 className="text-left text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif">
                                        Bulk
                                    </h1>
                                    <h6 className="text-gold-soft text-sm sm:text-base">
                                        Orders & distribution
                                    </h6>
                                </div>
                            </div>

                            <div className="h-3 mt-6 mb-6 w-full opacity-70 bg-[radial-gradient(circle,var(--color-gold-2)_2px,transparent_2px)] bg-size-[25px] bg-repeat-x" />

                        </article>
                    </aside>
                </div>

            </section>
            <section className="py-16 bg-cream-2">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                        <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold uppercase">get in touch</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-navy">Contact Kesbryan</h2>

                    <Link to="/Contact" onClick={refreshPage} className="mt-4 inline-flex items-center gap-2 text-gold font-mono text-sm hover:text-gold-2 transition-colors">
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