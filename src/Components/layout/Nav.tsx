import { NavLink } from "react-router-dom"
import { useEffect, useRef, useState } from "react"


export const Nav = ({ onNavigate }: { onNavigate?: () => void }) => {

    const handleRefresh = () => {
    
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onNavigate?.();
    }

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        isActive
            ? "font-semibold lg:underline border-gold underline-offset-7 decoration-2 decoration-gold hover:text-gold"
            : "text-navy transition-colors hover:text-gold lg:hover:decoration-gold relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 lg:hover:after:w-full";

    return (
        <>
            <NavLink className={linkClass} to="/Books" onClick={handleRefresh}>Books</NavLink>
            <NavLink className={linkClass} to="/Services" onClick={handleRefresh}>Services</NavLink>
            <NavLink className={linkClass} to="/About" onClick={handleRefresh}>About</NavLink>
            <NavLink className={linkClass} to="/Contact" onClick={handleRefresh}>Contact</NavLink>
            <NavLink
                to="/Submission"
                onClick={handleRefresh}
                className="lg:hidden bg-gold text-white text-center font-semibold px-6 py-2 rounded-md whitespace-nowrap hover:bg-gold/90 transition-colors shrink-0"
            >
                Submit a Manuscript
            </NavLink>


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