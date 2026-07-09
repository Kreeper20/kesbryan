import { NavLink } from "react-router-dom"
import { useState } from "react"
import ClickAwayListener from '@mui/material/ClickAwayListener';


export const Nav = () => {

    const handleRefresh = () => {
        window.scrollTo({ top: 0, behavior: 'smooth', });
    }


    const linkClass = ({ isActive }: { isActive: boolean }) =>
        isActive
            ? "font-semibold md:underline underline-offset-7 decoration-2 decoration-gold hover:text-gold"
            : "text-navy transition-colors hover:text-gold md:hover:decoration-gold relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 md:hover:after:w-full";

    return (
        <>
            <NavLink className={linkClass} to="/" onClick={handleRefresh} ></NavLink>
            <NavLink className={linkClass} to="/Books" onClick={handleRefresh}>Books</NavLink>
            <NavLink className={linkClass} to="/Services" onClick={handleRefresh}>Services</NavLink>
            <NavLink className={linkClass} to="/Submission" onClick={handleRefresh}>Submission</NavLink>
            <NavLink className={linkClass} to="/About" onClick={handleRefresh}>About</NavLink>
            <NavLink className={linkClass} to="/Contact" onClick={handleRefresh}>Contact</NavLink>
        </>

    )

}

const Mobilenav = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    };

    const handleClickAway = () => {
        setIsOpen(false);
    };

    

    return (
        <>
            <ClickAwayListener onClickAway={handleClickAway}>
                <nav className="relative w-full pr-6 md:pr-16 flex justify-end">
                    <div className="justify-between gap-6  hidden md:flex">
                        <Nav />
                    </div>
                    <div className="md:hidden mt-2">
                        <button
                            onClick={toggleMenu}
                            className="lg:hidden flex flex-col gap-1.5 p-2"
                            aria-label="Toggle menu"
                        >
                            <span
                                className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''
                                    }`}
                            />
                            <span
                                className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${isOpen ? 'opacity-0' : ''
                                    }`}
                            />
                            <span
                                className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`}
                            />
                        </button>
                    </div>
                </nav>
            </ClickAwayListener>

            {isOpen && (
                <div className="absolute left-0 right-0 top-full bg-cream/90 flex flex-col px-6 py-4 gap-4 border-t border-line md:hidden">
                    <Nav />
                </div>
            )}



        </>
    )
}

export default Mobilenav
