import { Link } from "react-router-dom";
import { MapPin, Phone as PhoneIcon, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="font-heading text-2xl font-bold mb-4">Matsu</p>
            <p className="text-cream/70 text-sm leading-relaxed max-w-xs">
              Japanese cuisine in Kahului, Maui. Serving the community with
              fresh ingredients and traditional preparation since day one.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cream/50 mb-4">
              Pages
            </p>
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-cream/80 hover:text-cream text-sm"
                style={{ textDecoration: "none" }}
              >
                Home
              </Link>
              <Link
                to="/menu"
                className="text-cream/80 hover:text-cream text-sm"
                style={{ textDecoration: "none" }}
              >
                Menu
              </Link>
              <Link
                to="/about"
                className="text-cream/80 hover:text-cream text-sm"
                style={{ textDecoration: "none" }}
              >
                About
              </Link>
              <Link
                to="/gallery"
                className="text-cream/80 hover:text-cream text-sm"
                style={{ textDecoration: "none" }}
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className="text-cream/80 hover:text-cream text-sm"
                style={{ textDecoration: "none" }}
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact info */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cream/50 mb-4">
              Visit
            </p>
            <div className="flex flex-col gap-3 text-sm text-cream/80">
              <a
                href="https://maps.google.com/?cid=11963835650579889741"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-cream/80 hover:text-cream"
                style={{ textDecoration: "none" }}
              >
                <MapPin size={16} className="mt-0.5 shrink-0" />
                161 Alamaha St, Kahului, HI 96732
              </a>
              <a
                href="tel:+18088710822"
                className="flex items-center gap-2 text-cream/80 hover:text-cream"
                style={{ textDecoration: "none" }}
              >
                <PhoneIcon size={16} className="shrink-0" />
                (808) 871-0822
              </a>
              <div className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 shrink-0" />
                <div>
                  <p>Mon-Sat: 11:00 AM - 9:00 PM</p>
                  <p>Sun: 11:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-10 border-cream/10" />

        <p className="text-center text-xs text-cream/40">
          &copy; {new Date().getFullYear()} Restaurant Matsu. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
