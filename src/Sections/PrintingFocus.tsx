import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

type ListingHeroProps = {
   
    images: string[]
}


export const PrintingFocus = ({
    images,
}: ListingHeroProps) => {

    const refreshPage = () => {
        window.scrollTo(0, 0);
    }

    return (
        <section className="py-16 bg-navy">
            <div className="container mx-auto px-6 md:[x] lg:px-24 xl:px-36">
                <div className="hidden md:grid md:grid-cols-2 gap-6 items-center">
                    <div className="text-left">
                        <div className="flex items-center justify-left gap-3 mb-4">
                            <span className="block w-7 h-0.5 bg-gold shrink-0"></span>
                            <span className="text-[11px] sm:text-xs xl:text-sm font-mono text-gold">WHAT WE DO</span>
                        </div>
                        <h2 className=" text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold font-serif text-white">We print. We publish.</h2>



                        <p className="mt-3 text-left text-sm sm:text-base lg:text-lg xl:text-xl text-white max-w-3xl mx-auto">
                            Kesbryan Limited brings your manuscripts, business cards, banners, brochures, and school materials to print, one team, one standard, from first draft or design to finished copies in your hands.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-start gap-4">
                            <Link to="/Contact" onClick={refreshPage} className="inline-block bg-navy group text-white px-6 py-3 rounded-md border-line-light border hover:bg-navy-3 transition-colors ">
                                Get Priniting Quote
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Services" onClick={refreshPage} className="inline-block border border-line-light text-navy bg-white px-6 py-3 rounded-md hover:bg-white/70 transition-colors ">
                                Explore Services
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 rounded-2xl overflow-hidden">
                        <img
                            src={images[0]}
                            alt="Kesbryan Printing and Publishing"
                            loading="lazy"
                            className="col-span-2 row-span-2 w-full h-full object-cover"
                        />
                        {images.slice(1, 5).map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt=""
                                className="w-full h-full object-cover aspect-square"
                            />
                        ))}
                    </div>
                </div>

                {/* Mobile view */}
                <div className="md:hidden">
                    <div className="relative rounded-2xl overflow-hidden">
                        <img
                            src={images[1]}
                            alt="Kesbryan Printing and Publishing"
                            className="w-full h-64 object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                            <p className="text-sm opacity-90">What we do</p>
                            <h2 className=" text-2xl sm:text-3xl  font-semibold font-serif text-white">We Print. We Publish.</h2>
                        </div>
                    </div>
                    <p className="mt-3 text-center text-sm sm:text-base lg:text-lg xl:text-xl text-white max-w-3xl mx-auto">
                        Kesbryan Limited brings your manuscripts, business cards, banners, brochures, and school materials to print, one team, one standard, from first draft or design to finished copies in your hands.
                    </p>
                    <div className="mt-4 grid grid-cols-1 text-center justify-center gap-4">
                            <Link to="/Contact" onClick={refreshPage} className="bg-navy group text-white px-6 py-3 rounded-md border-line-light border hover:bg-navy-3 transition-colors ">
                                Get Printing Quote
                                <ArrowRight className="inline-block ml-2 hover:transition-transform group-hover:translate-x-1 duration-200" size={16} />
                            </Link>
                            <Link to="/Services" onClick={refreshPage} className="border border-line-light text-navy bg-white px-6 py-3 rounded-md hover:bg-white/70 transition-colors ">
                                Explore Services
                            </Link>
                        </div>
                </div>
            </div>
        </section>
    )
}