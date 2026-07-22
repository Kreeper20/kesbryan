import { motion } from "framer-motion"
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";


export const Submission = () => {

    const [fileName, setFileName] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName(null);
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("/__forms.html", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) throw new Error("Submission failed");

            setIsSubmitted(true);
            form.reset();
            setFileName(null);
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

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



    return (
        <>
            <Helmet>
                <title>Submit a Manuscript | Kesbryan Limited</title>
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta name="description" content="Submit your manuscript to Kesbryan Limited for consideration. We welcome submissions from new and established authors across all categories." />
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
                    <motion.section

                        variants={stagger}
                    >
                        <div className="flex w-full gap-2 text-gold-soft group font-mono text-[10px] mb-4 md:mb-7">
                            <a href="/" className="">
                                <span className="group-hover:text-gold">HOME</span>
                            </a>
                            <span className="text-gold-soft/70">/</span>
                            <span className="text-gold">SUBMISSION</span>
                        </div>

                        <motion.div variants={fadeUp} className="flex items-center text-left justify-start gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs font-mono text-gold uppercase mb-">for authors</span>
                        </motion.div>
                        <motion.h3 variants={fadeUp} className="text-3xl font-semibold font-serif text-white md:text-5xl">Submit a manuscript</motion.h3>
                        <motion.p variants={fadeUp} className=" text-sm md:text-lg text-gold-soft">
                            We welcome manuscripts from new and established authors <br className="hidden lg:block" /> across every category we publish. Read the guidelines, then send us your work.

                        </motion.p>
                    </motion.section>
                </motion.div>
            </motion.section>

            <section className="py-16 bg-cream">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                    className="container grid md:grid-cols-2 grid-cols-1 gap-8 mx-auto px-6 md:px-16 lg:px-24 xl:px-36 text-left ">
                    <section>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="block w-7 h-0.5 bg-gold"></span>
                            <span className=" text-xs uppercase font-mono text-gold">BEFORE YOU SUBMIT</span>
                        </div>
                        <h3 className="text-3xl font-semibold font-serif text-navy md:text-4xl">Submission guidelines</h3>
                        <p className=" text-sm md:text-lg text-navy">
                            We guide a book through every stage of publishing with care and craft.
                        </p>

                        <div className="mt-6 ">
                            <div className=" border-t border-b border-navy/20 ">
                                <dl className="w-full  divide-y divide-navy/20">
                                    {[
                                        [0o1, "Manuscript Format", "Please submit your manuscript in a standard format (PDF, DOC, or DOCX) with clear headings and consistent formatting."],
                                        [0o2, "Synopsis", "Include a brief synopsis of your book (1-2 paragraphs) that highlights the main plot points and themes."],
                                        [0o3, "Author Bio", "Provide a short author biography (3-5 sentences) that includes relevant writing experience and background information."],
                                        [0o4, "Contact Information", "Include your full name, email address, and phone number so we can reach you regarding your submission."],
                                    ].map(([num, title, description]) => (
                                        <div key={num} className="flex flex-col gap-2 py-4">
                                            <dt className="text-sm font-mono text-gold">{title}</dt>
                                            <dd className="mt-1 text-sm text-navy">{description}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </section>



                    <aside className="flex flex-col items-center justify-center">
                        <div className="bg-white rounded-lg shadow-md w-full max-w-2xl p-6 md:p-10">

                            <form
                                name="manuscript"
                                method="POST"
                                data-netlify="true"
                                netlify-honeypot="bot-field"
                                encType="multipart/form-data"
                                onSubmit={handleSubmit}

                                className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-navy-3">


                                <input type="hidden" name="manuscript" value="manuscript" />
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
                                        name="name"
                                        type="text"
                                        required
                                        autoComplete="username"
                                        autoCapitalize="words"
                                        placeholder="Your name"
                                        className="border border-line rounded-md h-11 px-3 text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold transition" />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">
                                        Email <span className="text-burgundy">*</span>
                                    </label>
                                    <input

                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        autoCapitalize="none"
                                        placeholder="you@email.com"
                                        className="border border-line rounded-md h-11 px-3 text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold transition" />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">Manuscript Title <span className="text-burgundy">*</span></label>
                                    <input
                                        name="manuscript-title"
                                        type="text"
                                        required
                                        placeholder="Working title"
                                        className="border border-line rounded-md h-11 px-3 text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold transition"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">Category <span className="text-burgundy">*</span></label>
                                    <select
                                        name="category"
                                        required
                                        defaultValue=""
                                        className="border border-line rounded-md h-11 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-gold  cursor-pointer transition">
                                        <option value="" disabled hidden>Select a category</option>
                                        <option value="Educational">Educational</option>
                                        <option value="Children's">Children's</option>
                                        <option value="Fiction">Fiction</option>
                                        <option value="Non-Fiction">Non-Fiction</option>
                                        <option value="Academic">Academic</option>
                                        <option value="Religious / Inspirational">Religious / Inspirational</option>
                                        <option value="General Interest">General Interest</option>
                                        <option value="Other">Other</option>

                                    </select>
                                </div>

                                <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                                    <label className="font-semibold text-ink">
                                        Synopsis <span className="text-burgundy">*</span>
                                        <span className="text-xs font-normal text-gold">— a short summary of your book</span>
                                    </label>
                                    <textarea
                                        name="synopsis"
                                        id="synopsis"
                                        rows={4}
                                        required
                                        placeholder="What is the book about?"
                                        className="border border-line rounded-md p-3 text-ink placeholder:text-muted-2 focus:outline-none focus:ring-2 focus:ring-gold resize-none transition" />
                                </div>
                                <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                                    <label htmlFor="file-upload" className="font-semibold text-ink">
                                        Manuscript File <span className="text-burgundy">*</span>
                                        <span className="text-xs font-normal text-gold"> — PDF, DOC, or DOCX</span>
                                    </label>
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white border border-line rounded-md h-11 px-3 flex items-center text-muted-2 focus-within:ring-2 focus-within:ring-gold transition">
                                        <span className="block truncate">
                                            {fileName || "Select your manuscript file"}
                                        </span>
                                        <input id="file-upload" name="file" type="file" className="sr-only" onChange={handleFileChange} required accept=".pdf,.doc,.docx" />
                                        <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-sm font-medium text-navy hover:text-gold">
                                            Browse
                                        </span>
                                    </label>
                                </div>


                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="col-span-1 md:col-span-2 bg-navy hover:bg-navy-2 text-white font-mono text-sm tracking-wide py-3 rounded-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                                    {isSubmitting ? "Uploading..." : "Submit Manuscript"}
                                </button>

                                {isSubmitted ? (
                                    <div className="col-span-1 md:col-span-2 text-center text-navy-3 mt-2">
                                        Thank you for your submission! We will review your manuscript and be in touch.
                                    </div>
                                ) : error ? (
                                    <div className="col-span-1 md:col-span-2 text-center text-burgundy mt-2">
                                        {error}
                                    </div>
                                ) : <h6 className="col-span-1 md:col-span-2 text-xs text-center text-navy-3 mt-2">
                                    By submitting your manuscript, you agree to our terms and conditions and privacy policy.
                                </h6>}

                            </form>


                        </div>

                    </aside>

                </motion.div>
            </section>








        </>
    )
}