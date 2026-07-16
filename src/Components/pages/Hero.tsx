import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Titles } from '../ui/Titles'
import { alphabet, book, book2, book3, book4 } from '../../assets/Books/Imports'
import { Focusboxes } from '../ui/Focusboxes'
import { motion } from 'framer-motion'
import  { ContactBoxes } from '../ui/ContactBoxes'
import { netlifyImage } from '../../utils/netlifyImage'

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
                    className="relative z-10 items-center md:gap-x-32 grid md:grid-cols-2 mx-auto px-6 md:px-16 lg:px-24 xl:px-36 "
                >


                    <section>
                        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold">BOOK PUBLISHERS · EST. BENIN CITY</span>
                        </motion.div>
                        <motion.h1 variants={fadeUp} className="text-left text-4xl font-bold font-serif text-white md:text-6xl">
                            Nigerian stories & ideas, <br className="hidden lg:block" /> <span className="text-gold">published to last.</span>
                        </motion.h1>
                        <motion.p variants={fadeUp} className="mt-3 font-sans text-gold-soft text-lg">
                            Kesbryan Limited is a book publishing house in <br className="hidden lg:block" /> Benin City, Edo State,
                            producing titles that inform, <br className="hidden lg:block" /> educate, and inspire readers across schools, homes, and institutions.
                        </motion.p>

                        <motion.div variants={fadeUp} className=" mt-3 space-y-3 space-x-3">
                            <Link to="/Books" onClick={refreshPage} className="inline-block bg-navy group text-white px-6 py-3 rounded-md border-line-light border hover:bg-navy-3 transition-colors">
                                Explore our books
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Submission" onClick={refreshPage} className="inline-block border border-line-light text-navy bg-white px-6 py-3 rounded-md hover:bg-white/70 transition-colors">
                                Submit a manuscript
                            </Link>
                        </motion.div>

                        <motion.div variants={fadeUp} className="block w-full mt-12 h-0.5 bg-gold" />

                        <motion.div variants={fadeUp} className="mt-6 flex font-serif flex-wrap gap-6 md:gap-8 text-xs md:text-sm">

                            <div className="flex  flex-col">
                                <span className="text-gold font-mono">BASED IN</span>
                                <span className='text-2xl mt-1'>Benin City</span>
                            </div>

                            <div className="flex flex-col">

                                <span className="text-gold font-mono">FOUNDED IN</span>
                                <span className='text-2xl mt-1'>2010</span>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-gold font-mono">For</span>
                                <span className='text-2xl mt-1'>Readers & Schools</span>
                            </div>

                        </motion.div>
                    </section>
                    <aside className="order-first md:order-last">

                        <motion.img
                            src={netlifyImage(book, { w: 800, fm: 'webp', q: 75 })}
                            srcSet={`${netlifyImage(book, { w: 500, fm: 'webp', q: 75 })} 500w, ${netlifyImage(book, { w: 800, fm: 'webp', q: 75 })} 800w, ${netlifyImage(book, { w: 1100, fm: 'webp', q: 75 })} 1100w`}
                            sizes="(max-width: 768px) 90vw, 45vw"
                            alt="Books"
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            className="w-full h-auto rounded-lg shadow-sm"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                        />

                    </aside>
                </motion.div>
            </motion.section>

            <section className="py-16 bg-cream-2">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold"></span>
                        <span className=" text-xs font-mono text-gold">FROM THE CATALOGUE</span>
                    </div>
                    <h2 className="text-3xl font-semibold font-serif text-navy md:text-5xl">Featured Titles</h2>
                    <p className="text-lg text-navy/90">
                        A selection of books from our list
                    </p>
                    <Link to="/Books" onClick={refreshPage} className="mt-4 inline-flex items-center gap-2 text-gold font-mono text-sm hover:text-gold-2 transition-colors">
                        View all titles
                        <ArrowRight size={16} />
                    </Link>

                    <motion.div
                        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                        initial={{opacity: 0, y: 20, scale: 0.9}}
                        whileInView={{opacity: 1, y: 0, scale: 1}}
                        transition={{ duration:2}} 
                    >
                        <Titles title="World of Alphabets" description="Bryan Nursery Series, Book Three" author="J. Asawanta" image={alphabet} />
                        <Titles title="World of Numbers" description="Bryan Nursery Series, Book 3" author="Josephine Asawanta"image={book3} />
                        <Titles title="Effectively Maximize Your Time" description="Meditation on Time through the ages." author="I. N. Emmanuel, BA" image={book2} />
                        <Titles title="The Prayer Closet" description="Faith and devotional title on personal prayer." author="Etim Asuquo Ndekhedehe" image={book4} />
                    </motion.div>

                </div>
            </section>

            <section className="py-16 bg-cream">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-center">
                    <div className="flex items-center text-center justify-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold"></span>
                        <span className=" text-xs font-mono text-gold">WHAT WE PUBLISH</span>
                    </div>
                    <h3 className="text-3xl font-semibold font-serif text-navy md:text-5xl">Our Publishing Focus</h3>
                    <p className="mt-4 text-sm md:text-lg text-navy/90">
                        We publish a wide range of books, including fiction, non-fiction, educational materials, and children's literature.<br className="hidden md:block" /> Our titles cover various genres and topics, catering to diverse interests and age groups.
                    </p>

                    <motion.div
                        className="mt-3 grid md:grid-cols-2 lg:grid-cols-4 justify-evenly md:gap-6 gap-4"
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true, amount: 0.18 }}
                        variants={stagger}
                    >
                        <Focusboxes num="01" title="Educational Books" description="Textbooks, workbooks, and learning materials for primary and secondary levels." />
                        <Focusboxes num="02" title="Children's Books" description="Picture books, early readers, and stories that nurture young imaginations." />
                        <Focusboxes num="03" title="Academic Titles" description="Scholarly monographs, research, and reference works for institutions." />
                        <Focusboxes num="04" title="Fiction" description="Novels, short stories, and literary works by emerging and established voices." />
                        <Focusboxes num="05" title="Non-Fiction" description="Discover insightful and informative books that cover a wide range of topics." />
                        <Focusboxes num="06" title="Religious & Inspirational" description="Faith-based, devotional, and motivational titles for everyday readers." />
                        <Focusboxes num="07" title="General Interest" description="Lifestyle, culture, and wide-appeal titles for the curious reader." />

                        <div className="h-full flex flex-col text-left relative overflow-hidden shadow-sm rounded-lg bg-navy-3 p-6 hover:shadow-lg before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-gold before:-translate-y-full before:transition-transform before:duration-300 before:ease-out hover:before:translate-y-0">
                            <div className="h-full flex flex-col">
                                <h6 className="text-gold font-mono">08</h6>
                                <h3 className="text-xl font-semibold text-white font-serif mb-1">Have another idea?</h3>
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
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold">FOR AUTHORS</span>
                        </div>
                        <h1 className="text-left text-3xl font-semibold font-serif text-navy md:text-5xl">
                            Have a manuscript? <br /> We'd like to read it.
                        </h1>
                        <p className="mt-3 font-sans text-sm md:text-lg">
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
                            <Link to="/Submission" onClick={refreshPage} className="inline-block border group border-line-light bg-navy  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors">
                                Submit a manuscript
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Services" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 rounded-md hover:bg-white/70 transition-colors">
                                Our Services
                            </Link>

                        </motion.div>

                    </section>

                    <aside className="order-last flex items-center justify-center md:order-last">
                        <article className="w-full max-w-md">
                            <div className="h-full bg-navy p-6 md:p-12 rounded-lg shadow-sm hover:shadow-lg">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="block w-7 h-0.5 bg-gold"></span>
                                    <span className="text-xs font-mono text-gold">HOW IT WORKS</span>
                                </div>
                                <div className="text-white grid gap-6 grid-cols-2">
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">01</h6>
                                        <h3 className="text-lg font-semibold font-serif">Prepare</h3>
                                        <p className="text-sm text-white/90">Polish your manuscript and a short synopsis.</p>
                                    </div>
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">02</h6>
                                        <h3 className="text-lg font-semibold font-serif">Submit</h3>
                                        <p className="text-sm text-white/90">Send your manuscript to our <br className="hidden md:block" /> editorial team.</p>
                                    </div>
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">03</h6>
                                        <h3 className="text-lg font-semibold font-serif">Review</h3>
                                        <p className="text-sm text-white/90">Our editors will review your submission.</p>
                                    </div>
                                    <div className="text-left">
                                        <h6 className="text-gold font-mono">04</h6>
                                        <h3 className="text-lg font-semibold font-serif">Publish</h3>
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
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold">FOR SCHOOLS & INSTITUTIONS</span>
                        </div>
                        <h1 className="text-left text-3xl font-semibold font-serif text-white md:text-5xl">
                            Supporting education across Nigeria.
                        </h1>
                        <p className="mt-3 font-sans text-sm md:text-lg text-white">
                            We work with schools and institutions on curriculum supply, <br className="hidden md:block" /> educational materials, and bulk orders. <br className="" />  Tell us what you need and our team will respond.                        </p>

                        <motion.div variants={fadeUp} className=" mt-3 space-y-3 space-x-3">
                            <Link to="/Contact" onClick={refreshPage} className="inline-block border group border-line-light bg-navy  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors">
                                Make an enquiry
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Services" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 rounded-md hover:bg-white/70 transition-colors">
                                Trade & Bulk Orders
                            </Link>

                        </motion.div>

                    </section>

                    <aside className="order-first md:order-first">
                        <article>
                            <div className="text-gold-2 flex gap-4 md:gap-6 md:grid-cols-3 flex-wrap">
                                <div>
                                    <h1 className="text-left text-3xl font-semibold font-serif md:text-5xl">
                                        Schools
                                    </h1>
                                    <h6 className="text-gold-soft">
                                        Curriculum & supply
                                    </h6>
                                </div>
                                <div>
                                    <h1 className="text-left text-3xl font-semibold font-serif md:text-5xl">
                                        Institutions
                                    </h1>
                                    <h6 className="text-gold-soft">
                                        Educational materials/partnerships
                                    </h6>
                                </div>
                                <div>
                                    <h1 className="text-left text-3xl font-semibold font-serif  md:text-5xl">
                                        Bulk
                                    </h1>
                                    <h6 className="text-gold-soft">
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
                        <span className="block w-7 h-0.5 bg-gold"></span>
                        <span className=" text-xs font-mono text-gold uppercase">get in touch</span>
                    </div>
                    <h2 className="text-3xl font-semibold font-serif text-navy md:text-5xl">Contact Kesbryan</h2>
                   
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