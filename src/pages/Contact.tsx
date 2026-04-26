import { useState, FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { MapPin, Phone as PhoneIcon, Clock, Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const honeypot = (
      form.elements.namedItem("company_website") as HTMLInputElement
    )?.value;
    if (honeypot) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Helmet>
        <title>Contact | Restaurant Matsu, Kahului, Maui</title>
        <meta
          name="description"
          content="Contact Restaurant Matsu in Kahului, Maui. Call (808) 871-0822 for reservations and takeout. 161 Alamaha St, Kahului, HI 96732."
        />
      </Helmet>

      <main className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {/* Info column */}
            <div>
              <p className="section-label mb-3">Contact</p>
              <h1
                className="font-heading font-bold text-ink mb-6"
                style={{
                  fontSize: "clamp(2.5rem, 1.5rem + 5vw, 4rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                }}
              >
                Come eat with us.
              </h1>
              <p className="text-muted text-lg leading-relaxed mb-8">
                Call ahead for reservations or takeout. Walk-ins are welcome. For
                parties of six or more, we recommend calling at least a day in
                advance.
              </p>

              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-3">
                  <PhoneIcon
                    size={20}
                    className="mt-1 shrink-0 text-terracotta"
                  />
                  <div>
                    <p className="font-semibold text-ink">Phone</p>
                    <a
                      href="tel:+18088710822"
                      className="text-muted hover:text-terracotta"
                    >
                      (808) 871-0822
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="mt-1 shrink-0 text-terracotta"
                  />
                  <div>
                    <p className="font-semibold text-ink">Address</p>
                    <a
                      href="https://maps.google.com/?cid=11963835650579889741"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-terracotta"
                    >
                      161 Alamaha St
                      <br />
                      Kahului, HI 96732
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    size={20}
                    className="mt-1 shrink-0 text-terracotta"
                  />
                  <div>
                    <p className="font-semibold text-ink">Hours</p>
                    <p className="text-muted">Mon-Sat: 11:00 AM - 9:00 PM</p>
                    <p className="text-muted">Sun: 11:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form column */}
            <div className="bg-surface-raised p-8 md:p-10">
              <h2
                className="font-heading font-bold text-ink mb-6"
                style={{
                  fontSize: "clamp(1.5rem, 1rem + 2vw, 2.5rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                }}
              >
                Send a message.
              </h2>

              {submitted ? (
                <div className="py-8 text-center">
                  <p className="font-heading text-xl font-bold text-ink mb-2">
                    Message received.
                  </p>
                  <p className="text-muted">
                    We will get back to you shortly. For immediate needs, call us
                    at (808) 871-0822.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "-9999px",
                      opacity: 0,
                      height: 0,
                      width: 0,
                    }}
                  />

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-ink mb-1"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full border-2 border-ink/20 bg-cream px-4 py-3 text-ink placeholder:text-muted/50 focus:border-ink focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-ink mb-1"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full border-2 border-ink/20 bg-cream px-4 py-3 text-ink placeholder:text-muted/50 focus:border-ink focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-ink mb-1"
                    >
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full border-2 border-ink/20 bg-cream px-4 py-3 text-ink placeholder:text-muted/50 focus:border-ink focus:outline-none transition-colors"
                      placeholder="(808) 000-0000"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-ink mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full border-2 border-ink/20 bg-cream px-4 py-3 text-ink placeholder:text-muted/50 focus:border-ink focus:outline-none transition-colors resize-none"
                      placeholder="Reservation request, catering inquiry, or any question."
                    />
                  </div>

                  <button type="submit" className="btn-primary self-start">
                    <Send size={14} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
