import { Link } from "@tanstack/react-router";
import { NavLink } from "../utils/NavLink"
import { useEffect, useRef, useState } from "react"


export const Nav = ({ onNavigate }: { onNavigate?: () => void }) => {


    return (
        <>
            <NavLink to="/books" onNavigate={onNavigate} >Books</NavLink>
            <NavLink to="/services" onNavigate={onNavigate} >Services</NavLink>
            <NavLink to="/about" onNavigate={onNavigate} >About</NavLink>
            <NavLink to="/contact" onNavigate={onNavigate} >Contact</NavLink>
            <Link
                to="/submission"
            >
                <button className="lg:hidden w-full bg-navy text-white text-center font-semibold px-6 py-2 rounded-md whitespace-nowrap hover:bg-accent-2/90 transition-colors duration-300 shrink-0"
                    onClick={onNavigate}>Submit a Manuscript</button>
            </Link>


        </>
    )
}

const Mobilenav = () => {
    const [isOpen, setIsOpen] = useState(false)
    const navRef = useRef<HTMLElement>(null)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <>
            <nav ref={navRef}>
                <div className="relative w-full pr-6 md:pr-12 flex justify-end">
                    <div className="justify-between gap-6 hidden lg:flex">
                        <Nav />
                    </div>
                    <div className="lg:hidden mt-2">
                        <button
                            onClick={toggleMenu}
                            className="flex flex-col gap-1.5 p-2"
                            aria-label="Toggle menu"
                        >
                            <span className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                            <span className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </button>
                    </div>
                </div>
                <div
                    className={`absolute left-0 right-0 top-full flex flex-col overflow-hidden bg-cream/90 divide-y divide-line border-t border-line lg:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 px-6 py-4 gap-4' : 'max-h-0 opacity-0 px-6 py-0 gap-0'
                        }`}
                >
                    <Nav onNavigate={() => setIsOpen(false)} />
                </div>


            </nav>

        </>

    )
}

export default Mobilenav;