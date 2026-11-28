import { Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_CONTACT } from '../data/schoolData';
import { TulipLogo } from './TulipLogo';

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0A2239] text-slate-200"
    >
      {/* Subtle Tinted Campus Backdrop */}
      <img
        src="/src/assets/images/hero_campus_building_1795801767056.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[#0A2239]/85"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <TulipLogo className="h-11 w-11 shrink-0" />
              <div>
                <div className="font-display text-lg font-bold text-white">
                  Bright Tulips
                </div>
                <div className="text-xs font-medium text-amber-300">
                  International School
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Dedicated to nurturing intellectual curiosity, moral integrity, and athletic
              discipline across Kindergarten through Grade 12.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Explore Campus
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#about" className="text-slate-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#academics" className="text-slate-300 hover:text-white transition-colors">
                  Levels of Learning
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-slate-300 hover:text-white transition-colors">
                  Student Voices
                </a>
              </li>
              <li>
                <a href="#values" className="text-slate-300 hover:text-white transition-colors">
                  Guiding Values
                </a>
              </li>
              <li>
                <a href="#admissions" className="text-slate-300 hover:text-white transition-colors">
                  Admissions Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact Information
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>
                  {SCHOOL_CONTACT.addressLine1}, {SCHOOL_CONTACT.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <a
                  href={`tel:${SCHOOL_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="tabular-nums hover:text-white transition-colors"
                >
                  {SCHOOL_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <a
                  href={`mailto:${SCHOOL_CONTACT.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SCHOOL_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Bright Tulips International School. All rights reserved.</p>
          <p className="tabular-nums">Office Hours: {SCHOOL_CONTACT.hours}</p>
        </div>
      </div>
    </footer>
  );
}
