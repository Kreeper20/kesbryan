import { motion } from "framer-motion"
import { SupplyBoxes } from "../Components/ui/SupplyBoxes"
import { Link } from '@tanstack/react-router'
import { printer} from '../assets/Books/Imports'
import { Helmet } from "react-helmet-async"

export const Services = () => {

    const refreshPage = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };


    return (
        <>
        <Helmet>
                <title>Printing & Publishing Services | Kesbryan Limited</title>
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta name="description" content="Kesbryan Limited offers comprehensive printing and publishing services, including editorial, design, production, and distribution for authors, businesses, and schools." />
        </Helmet>
            <section id="Hero" className="relative overflow-hidden py-12 md:py-32 items-center bg-navy text-white">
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
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 container items-center md:gap-x-32 mx-auto px-6 lg:px-24 xl:px-36"
                >

                    <section>
                        <div className="flex w-full gap-2 text-gold-soft group font-mono text-[10px] mb-4 md:mb-7">
                            <a href="/" className="">
                                <span className="group-hover:text-gold">HOME</span>
                            </a>
                            <span className="text-gold-soft/70">/</span>
                            <span className="text-gold">SERVICES</span>
                        </div>

                        <div className="flex items-center text-left justify-start gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold">WHO WE ARE</span>
                        </div>
                        <h3 className="text-3xl font-semibold font-serif text-white md:text-5xl">Printing & Publishing Services</h3>
                        <p className=" text-sm md:text-lg text-gold-soft">
                            From first draft to final print, and everything in between. We make <br className="hidden lg:block" />books for schools & readers  and handle top‑notch print jobs for businesses and institutions.

                        </p>
                    </section>
                </motion.div>

            </section>

            <section className="py-16 bg-cream">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="container mx-auto px-6  lg:px-24 xl:px-36 text-left items-center "
                >

                    <div className="flex items-center gap-3 mb-2">
                        <span className="block w-7 h-0.5 bg-gold"></span>
                        <span className=" text-xs uppercase font-mono text-gold">for authors</span>
                    </div>
                    <h3 className="text-3xl font-semibold font-serif text-navy md:text-5xl">From manuscript to publication</h3>
                    <p className=" text-sm md:text-lg text-navy">
                        We guide a book through every stage of publishing with care and craft.

                    </p>

                    <div className="mt-6 ">
                        <div className=" border-t border-b border-navy/20 ">
                            <dl className="w-full  divide-y divide-navy/20">
                                {[
                                    [0o1, "Editorial & Proofreading", " Developmental editing, copy-editing, and proofreading to make every manuscript its best version."],
                                    [0o2, "Cover & Interior Design", " Considered typography, cover art direction, and clean interior layout for print and digital."],
                                    [0o3, "Printing & Production", " Quality printing in formats suited to schools, trade, and general readers."],
                                    [0o4, "Distribution & Sales", "Getting books to bookstores, schools, and institutions across Nigeria and beyond."],
                                ].map(([index, title, description]) => (
                                    <div key={index} className="grid text-left grid-cols-1 text-navy py-4">

                                        <div className="flex gap-4 items-center">
                                            <dt className="uppercase font-mono text-sm  text-gold">
                                                0{index}
                                            </dt>
                                            <dt className="uppercase font-serif text-sm md:text-lg font-bold text-navy">
                                                {title}
                                            </dt>
                                        </div>
                                        <div className="ml-8">
                                            <dd className=" text-xs md:text-base font-sans text-navy-3 m-0">
                                                {description}
                                            </dd>
                                        </div>
                                    </div>

                                ))}
                            </dl>
                        </div>
                    </div>


                </motion.div>
            </section>

            <section className="py-16 bg-cream-2">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="container mx-auto px-6 md:px-0 lg:px-24 xl:px-36"
            >
                <div className="rounded-xl overflow-hidden bg-white shadow-md md:flex">
 
                    <div className="md:w-2/5 shrink-0">
                        <img
                            src={printer}
                            alt="General printing services at Kesbryan"
                            loading="lazy"
                            className="h-64 w-full object-cover md:h-full"
                        />
                    </div>
 
                    <div className="p-8 md:p-12 text-left">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className="text-xs uppercase font-mono text-gold">for businesses & individuals</span>
                        </div>
                        <h3 className="text-3xl font-semibold font-serif text-navy md:text-5xl">General Printing</h3>
                        <p className="mt-2 text-sm md:text-lg text-navy">
                            Beyond books, delivering quality print production for businesses, churches, schools, and events.
                        </p>
 
                        <div className="mt-6">
                            <div className="border-t border-b border-navy/20">
                                <dl className="w-full divide-y divide-navy/20">
                                    {[
                                        [0o1, "Business Cards & Stationery", "Letterheads, business cards, and complementary slips printed to a professional finish."],
                                        [0o2, "Brochures & Flyers", "Marketing and event materials designed and printed for businesses, schools, and organizations."],
                                        [0o3, "Banners & Large Format", "Roll-up banners, signage, and large-format prints for events, storefronts, and campaigns."],
                                        [0o4, "Programs & Souvenirs", "Church programs, wedding souvenirs, school materials, and event booklets."],
                                        [0o5, "Binding & Finishing", "Spiral, perfect, and saddle-stitch binding with lamination and finishing options."],
                                    ].map(([index, title, description]) => (
                                        <div key={index} className="grid text-left grid-cols-1 text-navy py-4">
                                            <div className="flex gap-4 items-center">
                                                <dt className="uppercase font-mono text-sm text-gold">
                                                    0{index}
                                                </dt>
                                                <dt className="uppercase font-serif text-sm md:text-lg font-bold text-navy">
                                                    {title}
                                                </dt>
                                            </div>
                                            <div className="ml-8">
                                                <dd className="text-xs md:text-base font-sans text-navy-3 m-0">
                                                    {description}
                                                </dd>
                                            </div>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                            <Link
                                to="/contact"
                                onClick={refreshPage}
                                className="inline-block mt-6 bg-gold text-white font-semibold px-6 py-2 rounded-md hover:bg-gold/80 transition-colors duration-300"
                            >
                                Get a printing quote
                            </Link>
                        </div>
                    </div>
 
                </div>
            </motion.div>
        </section>

           

            <section className="py-16 bg-navy">
                <motion.div className="container mx-auto px-6 md:px-0.5  lg:px-24 xl:px-36 text-left items-center ">

                    <div className="flex items-center text-left justify-left gap-3 mb-2">
                        <span className="block w-7 h-0.5 bg-gold"></span>
                        <span className=" text-xs uppercase font-mono text-gold">for schools</span>
                    </div>
                    <h3 className="text-3xl font-semibold font-serif text-white md:text-5xl">Trade, supply & institutional orders</h3>
                    <p className=" text-sm md:text-lg text-gold-soft">
                        We supply classrooms with dependable titles at trade terms.
                    </p>

                    <div className="mt-6 ">
                        <SupplyBoxes />
                        <Link to="/contact" onClick={refreshPage} className="inline-block mt-6 bg-gold text-white font-semibold px-6 py-2 rounded-md hover:bg-gold/80 transition-colors duration-300">
                            Make an enquiry
                        </Link>
                    </div>


                </motion.div>
            </section>

            <section className="py-16 bg-cream">
                <motion.div className="container mx-auto px-6 md:px-0.5  lg:px-24 xl:px-36 text-center items-center ">
                    <div className="flex items-center text-center justify-center gap-3 mb-2">
                        <span className="block w-7 h-0.5 bg-gold"></span>
                        <span className=" text-xs uppercase font-mono text-gold">how we work</span>
                    </div>
                    <h3 className="text-3xl font-semibold font-serif text-navy md:text-5xl">A clear path to print</h3>

                    <div className="mt-6">
                        <dl className="grid grid-cols-1 md:grid-cols-4 gap-6 px-2">
                            {[
                                ["01", "Submit", "Send your manuscript, or tell us about your print job."],
                                ["02", "Review", "Our team reads and responds with next steps or a quote."],
                                ["03", "Produce", "Editing and design, or prepress and printing, bring the job to life."],
                                ["04", "Deliver", "We distribute your book, or deliver your finished print order."],
                            ].map(([num, title, description]) => (
                                <div key={num} className="border-t border-navy/20 pt-4 text-left">
                                    <dt className="font-mono text-sm text-gold mb-3">
                                        {num} <span className="text-gold/60">—</span>
                                    </dt>
                                    <dt className="font-serif text-lg font-bold text-navy mb-1">
                                        {title}
                                    </dt>
                                    <dd className="font-sans text-sm text-navy-3 m-0">
                                        {description}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </motion.div>



            </section >

            <section className="py-16 bg-cream-2">
                <motion.div className="container mx-auto px-6 md:px-0.5 lg:px-24 xl:px-36 items-center ">
                    <div className="bg-navy py-12 px-4 md:px-12 rounded-lg text-left">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs uppercase font-mono text-gold">ready to start?</span>
                        </div>
                        <h3 className="text-3xl font-semibold font-serif text-white md:text-5xl">Let's talk about your book or print order.</h3>

                        <div className=" mt-6 space-y-2 space-x-3">
                            <Link to="/submission" onClick={refreshPage} className="inline-block border border-line-light bg-navy  text-white px-6 py-3 rounded-md hover:bg-navy-3 transition-colors">
                                Submit a Manuscript
                            </Link>
                            <Link to="/contact" onClick={refreshPage} className="inline-block bg-white text-navy px-6 py-3 rounded-md hover:bg-white/70 transition-colors">
                                Request a Print Quote
                            </Link>
                        </div>
                    </div>

                </motion.div>
            </section>
        </>
    )
}