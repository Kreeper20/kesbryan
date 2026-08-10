import { motion } from "framer-motion";
import { ValuesBoxes } from "../Components/ui/ValuesBoxes"
import { Link } from '@tanstack/react-router'
import { valuesData } from "../Components/utils/ValueBoxesData";
import { Helmet } from "react-helmet-async";

export const About = () => {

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


    return (

        <>
        <Helmet>
                <title>About Us | Kesbryan Limited</title>
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta name="description" content="Learn about Kesbryan Limited, a printing and publishing house in Benin City, Nigeria. Discover our values, mission, and the services we offer to authors, schools, and businesses." />
        </Helmet>
            <motion.section id="Hero"
                initial="initial"
                animate="animate"
                variants={stagger}

                className="relative overflow-hidden py-12 md:py-32 items-center bg-navy text-white">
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

                    className="relative z-10 container items-center md:gap-x-32 mx-auto px-6 md:px-16 lg:px-24 xl:px-36">


                    <motion.section variants={stagger} initial="initial" animate="animate">
                        <div className="flex w-full gap-2 text-gold-soft group font-mono text-[10px] mb-4 md:mb-7">
                            <a href="/" className="">
                                <span className="group-hover:text-gold">HOME</span>
                            </a>
                            <span className="text-gold-soft/70">/</span>
                            <span className="text-gold">ABOUT</span>
                        </div>

                        <motion.div
                            variants={fadeUp}
                            className="flex items-center text-left justify-start gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold">WHO WE ARE</span>
                        </motion.div>
                        <motion.h3
                            variants={fadeUp}
                            className="text-3xl font-semibold font-serif text-white md:text-5xl"
                        >
                            A printing & publishing house in Benin City
                        </motion.h3>
                        <motion.p
                            variants={fadeUp}
                            className="mt-4 text-sm md:text-lg text-gold-soft"
                        >
                            Kesbryan Limited is a printing & publishing firm in Benin City, Edo State, Nigeria. <br className="hidden lg:block" /> The company develops
                            and distributes high‑quality books and produces print work for <br className="hidden lg:block" /> businesses, schools, and events,
                            helping to inform, educate, and inspire its audiences.

                        </motion.p>
                    </motion.section>
                </motion.div>

            </motion.section>



            <section className="py-16 bg-cream">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-center">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="block w-7 h-0.5 bg-gold"></span>
                        <span className=" text-xs font-mono text-gold">OUR VALUES</span>
                    </div>
                    <h3 className="text-3xl font-semibold font-serif text-navy md:text-5xl">What we stand for</h3>
                    <p className=" text-sm md:text-lg text-wrap text-navy-soft">
                        At Kesbryan Limited, we are committed to upholding the  highest standards of integrity,<br className="hidden lg:block" /> quality, and excellence in every book we publish and every job we print.
                        We believe in fostering a culture of creativity, <br className="hidden lg:block" />  collaboration, and continuous learning, and we strive to make  a positive impact on the communities we serve.
                    </p>

                    <div className="mt-3 md:mt-6 grid md:grid-cols-2 lg:grid-cols-3 justify-evenly md:gap-3 gap-4">
                        {valuesData.map((value) => (
                            <ValuesBoxes
                                key={value.num}
                                num={value.num}
                                title={value.title}
                                description={value.description}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-navy">
                <div className="container mx-auto grid grid-cols-2 px-6 md:px-16 lg:px-24 xl:px-36 items-center text-left justify-start">
                    <section className="col-span-2 md:col-span-1">
                        <div className="flex  items-center gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold">AT A GLANCE</span>
                        </div>
                        <h3 className="text-3xl font-semibold font-serif text-white md:text-5xl">Kesbryan Limited</h3>
                        <p className=" text-sm md:text-lg text-wrap text-gold-soft">
                            A snapshot of the company.
                        </p>

                    </section>

                    <aside className="col-span-2 md:col-span-1">

                        <div className="mt-6 border-t border-white/10">
                            <dl className="w-full divide-y divide-white/20">
                                {[
                                    ["TYPE", "Printing & Publishing Company"],
                                    ["LOCATION", "Benin City, Edo State"],
                                    ["COUNTRY", "Nigeria"],
                                    ["FOCUS", "Books, Schools & Print for Business"],
                                ].map(([title, value]) => (
                                    <div
                                        key={title}
                                        className="grid grid-cols-2 items-center py-4"
                                    >
                                        <dt className="uppercase text-xs tracking-[0.2em] text-gold">
                                            {title}
                                        </dt>

                                        <dd className="text-right text-sm font-serif text-white m-0">
                                            {value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                    </aside>

                </div>
            </section>

            <section className="py-8 bg-cream">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-center items-center ">
                    <h3 className="text-3xl font-semibold font-serif text-navy md:text-5xl">Work with Kesbryan</h3>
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