import Mobilenav from './Nav'
import { logo } from '../../assets/Books/Imports'
import { NavLink, Link as RouterLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { netlifyImage } from '../../utils/netlifyImage'

export const Header = () => {

    const handleRefresh = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-100 w-full border-b border-line-light bg-cream-2 backdrop-blur-sm shadow-xs shadow-navy-3"
        >
            <motion.div className="mx-auto flex h-16 max-w-7xl items-center px-4">
                <RouterLink to="/" onClick={handleRefresh} className="shrink-0">
                    <img
                        src={netlifyImage(logo, { w: 264, fm: 'webp', q: 80 })}
                        alt="Kesbryan Logo"
                        loading="eager"
                        decoding="async"
                        className="h-14 w-auto px-4 py-1 md:w-66 cursor-pointer mt-2"
                    />
                </RouterLink>
                <div className="flex-1" />
                <Mobilenav/>
                <NavLink
                    to="/Submission"
                    onClick={handleRefresh}
                    className="hidden lg:inline-block bg-gold text-white font-semibold px-6 py-2 rounded-md whitespace-nowrap hover:bg-gold/90 transition-colors shrink-0"
                >
                    Submit a Manuscript
                </NavLink>
            </motion.div>
        </motion.header>
    )
}
