import { logo } from "../../assets/Books/Imports"
import { PhoneCall, Mail, MapPin } from "lucide-react"
import { Link } from "react-router-dom"



export const Footer = () => {

  const handleRefresh = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  return (
    <footer className="border-t border-line bg-cream-2">



      <div className="mx-auto max-w-screen-2xl items-center px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">

        <div className="md:col-span-3 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Kesbryan Logo" className="h-12 w-36 block " />
          </div>
          <p className="text-sm text-muted leading-relaxed max-w-xs">
            A book publishing company in Benin City, Edo State, producing titles that inform, educate, and inspire.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <span className="block w-6 h-0.5 bg-gold-slate" />
            <span className="text-xs font-mono text-gold-slate tracking-widest">EST. BENIN CITY</span>
          </div>
        </div>



        <div className="hidden md:block md:col-span-1" />

        <div className="md:col-span-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink mb-4">Explore</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/books" onClick={handleRefresh} className="hover:text-ink transition-colors">Books</Link></li>
            <li><Link to="/services" onClick={handleRefresh} className="hover:text-ink transition-colors">Services</Link></li>
            <li><Link to="/about" onClick={handleRefresh} className="hover:text-ink transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink mb-4">Work With Us</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/submission" onClick={handleRefresh} className="hover:text-ink transition-colors">Submit a Manuscript</Link></li>
            <li><Link to="/contact" onClick={handleRefresh} className="hover:text-ink transition-colors">Make an Inquiry</Link></li>
            <li><Link to="/contact" onClick={handleRefresh} className="hover:text-ink transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink mb-4">Contact</h2>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold-slate" />
              <span>Benin City, Edo State, Nigeria</span>
            </li>
            <li>
              <a href="mailto:kessbryan2007@gmail.com" className="flex items-center gap-2 hover:text-ink transition-colors">
                <Mail size={15} className="shrink-0 text-gold-slate" />
                <span>kessbryan2007@gmail.com</span>
              </a>
            </li>
            <li>
              <a href="tel:+2348052484411" className="flex items-center gap-2 hover:text-ink transition-colors">
                <PhoneCall size={15} className="shrink-0 text-gold-slate" />
                <span>+234 805 248 4411</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted font-mono">
          <span>&copy; {new Date().getFullYear()} Kesbryan Limited. All rights reserved.</span>
          <span className="md:block text-center">11B Nekpenekpen Street
            Between First and 2nd East Circular Road
            Benin City, Edo State
            Nigeria</span>
        </div>
      </div>

    </footer>
  )
}