import { logo } from "../../assets/Books/Imports"
import { PhoneCall, Mail, MapPin } from "lucide-react"
import { Link } from "@tanstack/react-router"

const heading = "mb-4 font-mono text-xs font-medium uppercase tracking-widest text-ink"
const navLink = "text-muted transition-colors hover:text-ink"

export const Footer = () => {

  return (
    <footer className="border-t border-line bg-cream-2">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          <div className="sm:col-span-2 lg:col-span-4">
            <img src={logo} alt="Kesbryan Logo" className="block h-12 w-36" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A book publishing company in Benin City, Edo State, producing titles that inform, educate, and inspire.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="block h-0.5 w-6 shrink-0 bg-gold-slate" />
              <span className="font-mono text-xs tracking-widest text-gold-slate">EST. BENIN CITY</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className={heading}>Explore</h2>
            <div className="flex flex-col gap-2 text-sm font-extralight">
              <Link to="/books" className={navLink}>Books</Link>
              <Link to="/services" className={navLink}>Services</Link>
              <Link to="/about" className={navLink}>About Us</Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className={heading}>Work With Us</h2>
            <div className="flex flex-col gap-2 text-sm font-extralight">
              <Link to="/submission" className={navLink}>Submit a Manuscript</Link>
              <Link to="/contact" className={navLink}>Make an Enquiry</Link>
              <Link to="/contact" className={navLink}>Contact</Link>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className={heading}>Contact</h2>
            <ul className="flex flex-col gap-3 text-sm font-extralight text-muted">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-1 shrink-0 text-gold-slate" />
                <span className="min-w-0">Benin City, Edo State, Nigeria</span>
              </li>
              <li>
                <a href="mailto:kessbryan2007@gmail.com" className={`flex items-start gap-2 ${navLink}`}>
                  <Mail size={15} className="mt-1 shrink-0 text-gold-slate" />
                  <span className="min-w-0 wrap-break-word">kessbryan2007@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+2348052484411" className={`flex items-start gap-2 ${navLink}`}>
                  <PhoneCall size={15} className="mt-1 shrink-0 text-gold-slate" />
                  <span className="min-w-0">+234 805 248 4411</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 font-mono text-xs text-muted md:flex-row md:gap-8 lg:px-12">
          <p className="text-center md:text-left">&copy; {new Date().getFullYear()} Kesbryan Limited. All rights reserved.</p>
          <address className="max-w-md text-center leading-relaxed not-italic md:max-w-none md:text-right">
            11B Nekpenekpen Street, Between First and 2nd East Circular Road, Benin City, Edo State, Nigeria
          </address>
        </div>
      </div>

    </footer>
  )
}
