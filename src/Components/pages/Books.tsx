import { alphabet, book10, book11, book12, book13, book15, book17, book18, book19, book2, book20, book21, book22, book3, book4, book5, book6, book7, book8, book9 } from "../../assets/Books/Imports"
import { Titles } from "../ui/Titles"
import { Link } from 'react-router-dom'
import { motion } from "framer-motion"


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

export const Books = () => {
    return (
        <>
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
                        <Titles title="World of Alphabets" description="Bryan Nursery Series, Book 2, Age 4." author="Wilson Okoh, Josephine Asawanta, Bryan Ose-Iyoha" image={book15} />
                        <Titles title="World of Alphabets" description="Bryan Nursery Series, Book Three, Age 5+." author="J. Asawanta, Winifred Ejiro" image={alphabet} />
                        <Titles title="World of Alphabets" description="Bryan Nursery Series, Book 3, Age 5." author="Wilson Okoh, Josephine Asawanta, Bryan Ose-Iyoha" image={book18} />
                        <Titles title="World of Numbers" description="Bryan Nursery Series, Book 1, Age 3." author="Josephine Asawanta, Ray Akhidenor, Bryan Ose-Iyoha" image={book11} />
                        <Titles title="World of Numbers" description="Bryan Nursery Series, Book 2, Age 4." author="Josephine Asawanta, Ray Akhidenor, Bryan Ose-Iyoha" image={book12} />
                        <Titles title="World of Numbers" description="Bryan Nursery Series, Book 3, Age 5." author="Josephine Asawanta, Ray Akhidenor, Bryan Ose-Iyoha" image={book3} />
                        <Titles title="A King Is Born" description="Bryan Series illustrated story title." author="Author not listed on cover" image={book13} />
                        <Titles title="Age of Innocence" description="Literary title by Okoemu Barnabas." author="Okoemu Barnabas" image={book10} />
                        <Titles title="How to Effectively Maximize Your Time" description="Meditation on Time through the ages." author="I. N. Emmanuel, BA" image={book2} />
                        <Titles title="The Chosen Orphan" description="Bryan Series illustrated story title." author="Author not listed on cover" image={book22} />
                        <Titles title="The Prayer Closet" description="Faith and devotional title on personal prayer." author="Etim Asuquo Ndekhedehe" image={book4} />
                        <Titles title="The Praying Heart" description="Devotional title on prayer life." author="Etim Asuquo Ndekhedehe" image={book19} />
                        <Titles title="The War Lock" description="Fiction title with graphic cover art." author="Ebadan Itohan Stephanie" image={book21} />
                        <Titles title="Tortoise in the Market" description="Bryan Series story set in Ukpogo Market." author="Bryan Ose-Iyoha" image={book17} />
                        <Titles title="Copy Writing" description="Bryan Nursery Series, Book 2, Age 4." author="J. Asawanta, Winifred Ejiro" image={book8} />
                        <Titles title="Copy Writing" description="Bryan Nursery Series, Book 3, Age 5." author="J. Asawanta, Winifred Ejiro" image={book9} />
                        <Titles title="Creative Art" description="Bryan Nursery Series, Book 1, Age 3." author="J. Asawanta, Winifred Ejiro" image={book6} />
                        <Titles title="Creative Art" description="Bryan Nursery Series, Book 3, Age 5." author="J. Asawanta, Winifred Ejiro" image={book7} />
                        <Titles title="Health Science" description="Bryan Nursery Series, Book 2, Age 4+." author="J.O. Asawanta, Winifred Ejiro, Jenny Edeghonghon" image={book5} />
                        <Titles title="Health Science" description="Bryan Nursery Series, Book 3, Age 5+." author="J.O. Asawanta, Winifred Ejiro, Jenny Edeghonghon" image={book20} />
                        


                    </div>


                </motion.div>
            </section>

            <section className="py-16 bg-navy">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-center items-center ">
                    <h3 className="text-3xl font-semibold font-serif text-white md:text-5xl">Want your book published?</h3>
                    <p className=" text-sm md:text-lg text-gold-soft mt-2">
                        We're always reading new manuscripts from Nigerian and international authors.</p>


                    <div className=" mt-3 space-y-2 md:space-y-0 md:flex md:justify-center md:gap-4">
                        <Link to="/Submission" className="inline-block border group border-line-light bg-navy w-2xs  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors">
                            Submit a Manuscript
                        </Link>
                        <Link to="/Contact" className="inline-block bg-white text-navy px-6 py-3 w-2xs rounded-md hover:bg-white/70 transition-colors">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>

        </>
    )
}    