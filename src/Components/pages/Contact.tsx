import { motion } from "framer-motion"
import { useState, type FormEvent } from 'react';
import { ContactBoxes } from "../ui/ContactBoxes";
import { Helmet } from "react-helmet-async";

export const Contact = () => {

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const form = e.currentTarget;
        const formData = new FormData(form);
        const params = new URLSearchParams();
        formData.forEach((value, key) => {
            if (typeof value === "string") params.append(key, value);
        });

        try {
            const response = await fetch("/__forms.html", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: params.toString(),
            });

            if (!response.ok) throw new Error("Submission failed");

            setIsSubmitted(true);
            form.reset();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };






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

    return (
        <>
         <Helmet>
                <title>Contact Us | Kesbryan Limited</title>
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta name="description" content="Get in touch with Kesbryan Limited for inquiries about publishing, printing, school supplies, or general questions. We are here to assist you." />
         </Helmet>
            <motion.section
                id="Hero"
                className="relative overflow-hidden py-12 md:py-32 items-center bg-navy text-white"
                initial="initial"
                animate="animate"
                variants={stagger}
            >
                <div
                    className="absolute inset-0 z-0 opacity-50"
                    style={{
                        backgroundImage: 'var(--motif)',
                        backgroundSize: '46px 46px',
                        WebkitMaskImage: 'radial-gradient(120% 90% at 78% 18%, #000 0%, transparent 80%)',
                        maskImage: 'radial-gradient(120% 90% at 78% 18%, #000 0%, transparent 80%)',
                    }}
                />
                <div className="relative z-10 container items-center md:gap-x-32 mx-auto px-6 md:px-16 lg:px-24 xl:px-36">
                    <motion.section>
                        <div className="flex w-full gap-2 text-gold-soft group font-mono text-[10px] mb-4 md:mb-7">
                            <a href="/" className="">
                                <span className="group-hover:text-gold">HOME</span>
                            </a>
                            <span className="text-gold-soft/70">/</span>
                            <span className="text-gold">CONTACT</span>
                        </div>

                        <motion.div variants={fadeUp} className="flex items-center text-left justify-start gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold uppercase">get in touch</span>
                        </motion.div>
                        <motion.h3 className="text-3xl font-semibold font-serif text-white md:text-5xl" variants={fadeUp}>
                            Contact us
                        </motion.h3>
                        <motion.p className=" text-sm md:text-lg text-gold-soft" variants={fadeUp}>
                            Whether you're an author looking to publish, a business needing custom print, <br className="hidden lg:block" /> 
                            a school or institution in need of educational materials, or a reader who loves great books, we’d love to hear from you.
                        </motion.p>
                    </motion.section>
                </div>
            </motion.section>


            <motion.section
                className="py-16 bg-cream">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}>
                    <ContactBoxes />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                    className="container grid md:grid-cols-2 grid-cols-1 gap-8 mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-left ">
                    <motion.section>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs uppercase font-mono text-gold">send a message</span>
                        </div>
                        <motion.h3 variants={fadeUp}
                            className="text-3xl font-semibold font-serif text-navy md:text-4xl">
                            Make an inquiry
                        </motion.h3>
                        <motion.p
                            variants={fadeUp}
                            className=" text-sm md:text-lg text-navy">
                            Tell us a little about what you need and we'll get back to you as soon as possible. 
                             Whether it's a manuscript question, a print job, a trade or school order, or a general inquiry.
                        </motion.p>
                    </motion.section>



                    <motion.aside>
                        <div className="bg-white rounded-lg shadow-md w-full max-w-2xl p-6 md:p-10">

                            <form
                                name="Contact"
                                method="POST"
                                data-netlify="true"
                                netlify-honeypot="bot-field"
                                onSubmit={handleSubmit}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-navy-3">

                                <input type="hidden" name="contact" value="contact" />
                                <p className="hidden">
                                    <label>
                                        Don't fill this out: <input name="bot-field" />
                                    </label>
                                </p>




                                <div className="flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">
                                        Full Name <span className="text-burgundy">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        autoComplete="name"
                                        autoCapitalize="words"
                                        required

                                        placeholder="Your name"
                                        className="border border-line rounded-md h-11 px-3 text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold transition" />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">
                                        Email
                                        <span className="text-burgundy">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        autoCapitalize="none"
                                        required
                                        placeholder="you@email.com"
                                        className="border border-line rounded-md h-11 px-3 text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold transition" />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">
                                        Organisation
                                        <span className="text-xs font-normal text-gold">— Optional</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="organisation"
                                        autoComplete="organisation"
                                        autoCapitalize="words"
                                        placeholder="School, Company, or Organisation"
                                        className="border border-line rounded-md h-11 px-3 text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold transition"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">Inquiry Type <span className="text-burgundy">*</span></label>
                                    <select
                                        name="inquiry"
                                        defaultValue=""
                                        required
                                        className="border border-line rounded-md h-11 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-gold  cursor-pointer transition">
                                        <option value="" disabled hidden>Select a category</option>
                                        <option value="manuscript">Author / Manuscript</option>
                                        <option value="printing / print order">Printing / Print Order</option>
                                        <option value="school supply">School Supply</option>
                                        <option value="bulk">Bulk / Institutional</option>
                                        <option value="general">General Inquiry</option>
                                    </select>
                                </div>

                                <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">Message <span className="text-burgundy">*</span></label>
                                    <textarea
                                        rows={4}
                                        name="message"
                                        autoComplete="additional-name"
                                        autoCapitalize="words"
                                        required
                                        placeholder="How can we help?"
                                        className="border border-line rounded-md p-3 required text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold resize-none transition" />
                                </div>


                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="col-span-1 md:col-span-2 bg-navy hover:bg-navy-2 text-white font-mono text-sm tracking-wide py-3 rounded-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                                    {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                                </button>

                                {isSubmitted ? (
                                    <div className="col-span-1 md:col-span-2 text-center text-navy-3 mt-2">
                                        Thank you for your inquiry! We will respond within a few business days.
                                    </div>
                                ) : error ? (
                                    <div className="col-span-1 md:col-span-2 text-center text-burgundy mt-2">
                                        {error}
                                    </div>
                                ) : <h6 className="col-span-1 md:col-span-2 text-xs text-center text-navy-3 mt-2">
                                    We aim to respond within a few business days
                                </h6>}



                            </form>
                        </div>

                    </motion.aside>

                </motion.div>
            </motion.section>

        </>

    )
}