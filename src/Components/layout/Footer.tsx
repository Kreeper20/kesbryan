import { logo } from "../../assets/Books/Imports"
import { PhoneCall, Mail, MapPin } from "lucide-react"
import { netlifyImage } from "../../utils/netlifyImage"



export const Footer = () => {


  return (
    <footer className="border-t border-line bg-cream-2">



      <div className="mx-auto max-w-7xl items-center px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">

        <div className="md:col-span-3 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img src={netlifyImage(logo, { w: 144, fm: 'webp', q: 80 })} loading="lazy" decoding="async" alt="Kesbryan Logo" className="h-12 w-36 block " />
          </div>
          <p className="text-sm text-muted leading-relaxed max-w-xs">
            A book publishing company in Benin City, Edo State, producing titles that inform, educate, and inspire.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <span className="block w-6 h-0.5 bg-gold" />
            <span className="text-xs font-mono text-gold tracking-widest">EST. BENIN CITY</span>
          </div>
        </div>



        <div className="hidden md:block md:col-span-1" />

        <div className="md:col-span-2">
          <h6 className="text-xs font-mono font-bold uppercase tracking-widest text-ink mb-4">Explore</h6>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href="/books" className="hover:text-ink transition-colors">Books</a></li>
            <li><a href="/services" className="hover:text-ink transition-colors">Services</a></li>
            <li><a href="/about" className="hover:text-ink transition-colors">About Us</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h6 className="text-xs font-mono font-bold uppercase tracking-widest text-ink mb-4">Work With Us</h6>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href="/submit" className="hover:text-ink transition-colors">Submit a Manuscript</a></li>
            <li><a href="/contact" className="hover:text-ink transition-colors">Make an Inquiry</a></li>
            <li><a href="/contact" className="hover:text-ink transition-colors">Contact</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h6 className="text-xs font-mono font-bold uppercase tracking-widest text-ink mb-4">Contact</h6>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
              <span>Benin City, Edo State, Nigeria</span>
            </li>
            <li>
              <a href="mailto:kessbryan2007@gmail.com" className="flex items-center gap-2 hover:text-ink transition-colors">
                <Mail size={15} className="shrink-0 text-gold" />
                <span>kessbryan2007@gmail.com</span>
              </a>
            </li>
            <li>
              <a href="tel:+2349134103120" className="flex items-center gap-2 hover:text-ink transition-colors">
                <PhoneCall size={15} className="shrink-0 text-gold" />
                <span>+234 913 410 3120</span>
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
