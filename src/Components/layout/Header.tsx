import Mobilenav from './Nav'
import {logo} from '../../assets/Books/Imports'
import { Link as RouterLink } from 'react-router-dom'
import { motion } from 'framer-motion'

export const Header = () => {

     const handleRefresh = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return (
        <motion.header 
        initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        className="sticky top-0 z-100 w-full border-b border-line-light bg-cream-2 backdrop-blur-sm shadow-xs shadow-navy-3">
            <motion.div 
            className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
                <RouterLink to="/" onClick={handleRefresh}>
                <img src={logo} alt="Kesbryan Logo" className=" h-14 w-full px-4 py-1 md:w-66 cursor-pointer mt-2" />
                </RouterLink>
                <Mobilenav />
            </motion.div>
        </motion.header>
    )
}
