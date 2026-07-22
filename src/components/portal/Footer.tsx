import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gov-green-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/sa-coat-of-arms-logo.png"
                alt="Coat of Arms"
                width={48}
                height={48}
                className="h-12 w-auto"
              />
              <div>
                <p className="font-heading font-bold text-gov-gold text-sm">
                  Department of Employment &amp; Labour
                </p>
                <p className="text-xs opacity-70">Republic of South Africa</p>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Committed to creating a conducive working environment and promoting employment equity in South Africa.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-gov-gold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/jobs" className="opacity-80 hover:opacity-100 hover:text-gov-gold transition-colors">Browse Jobs</Link></li>
              <li><Link href="/about" className="opacity-80 hover:opacity-100 hover:text-gov-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="opacity-80 hover:opacity-100 hover:text-gov-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/track" className="opacity-80 hover:opacity-100 hover:text-gov-gold transition-colors">Track Application</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-gov-gold mb-4 text-sm uppercase tracking-wider">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FiPhone className="w-4 h-4 mt-0.5 text-gov-gold shrink-0" />
                <span className="opacity-80">0800 701 701 (Fraud Hotline)</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMail className="w-4 h-4 mt-0.5 text-gov-gold shrink-0" />
                <span className="opacity-80">info@labour.gov.za</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin className="w-4 h-4 mt-0.5 text-gov-gold shrink-0" />
                <span className="opacity-80">Laboria House, 215 Francis Baard St, Pretoria</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-xs opacity-70">
            <Link href="/about" className="hover:text-gov-gold transition-colors">Terms &amp; Conditions</Link>
            <span>·</span>
            <Link href="/about" className="hover:text-gov-gold transition-colors">Privacy Policy</Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-gov-gold transition-colors">Contact Us</Link>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-gov-gold hover:text-gov-green-dark transition-colors" aria-label="Facebook">
              <FaFacebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-gov-gold hover:text-gov-green-dark transition-colors" aria-label="Twitter">
              <FaTwitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-gov-gold hover:text-gov-green-dark transition-colors" aria-label="Instagram">
              <FaInstagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-gov-gold hover:text-gov-green-dark transition-colors" aria-label="YouTube">
              <FaYoutube className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="text-center py-3 text-xs opacity-50 border-t border-white/5">
          <span>&copy; {new Date().getFullYear()} Department of Employment & Labour. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}
