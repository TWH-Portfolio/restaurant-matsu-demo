import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, MapPin, Phone as PhoneIcon } from "lucide-react";

const highlights = [
  {
    title: "Sushi & Sashimi",
    description:
      "Sliced to order from fish delivered daily. Nigiri, rolls, and chef-selected sashimi platters.",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Donburi & Noodles",
    description:
      "Katsu don, udon, ramen, and tempura soba. Each bowl built from scratch.",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Bento & Plates",
    description:
      "Combination plates and bento boxes for lunch and dinner. Teriyaki, tempura, and grilled fish.",
    image:
      "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=600&h=400&fit=crop&q=80",
  },
];

const testimonials = [
  {
    text: "Best sushi on Maui. We come every week. The fish is always fresh and the portions are generous.",
    name: "K. Tanaka",
    detail: "Kahului regular, March 2025",
  },
  {
    text: "Ordered the chirashi bowl and it was beautiful. The rice was perfect and the fish tasted like it came straight off the boat.",
    name: "M. Rodriguez",
    detail: "Visitor from California, January 2025",
  },
  {
    text: "Reliable, no-nonsense Japanese food. The lunch specials are a great deal. My go-to spot when I want something solid.",
    name: "D. Lau",
    detail: "Wailuku, December 2024",
  },
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Restaurant Matsu | Japanese Cuisine, Kahului, Maui</title>
        <meta
          name="description"
          content="Japanese restaurant in Kahului, Maui. Fresh sushi, traditional Japanese dishes, and warm hospitality on Alamaha Street. Dine in or take out."
        />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="relative pt-24 pb-16 md:pt-32 md:pb-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
              <div>
                <p className="section-label mb-4">Kahului, Maui</p>
                <h1
                  className="font-heading font-bold text-ink mb-6"
                  style={{
                    fontSize: "clamp(2.5rem, 1.5rem + 5vw, 5rem)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.03em",
                  }}
                >
                  Japanese food,
                  <br />
                  prepared with care.
                </h1>
                <p className="text-muted text-lg max-w-md mb-8 leading-relaxed">
                  Restaurant Matsu has served Kahului from 161 Alamaha Street
                  for years. Fresh sushi, handmade noodles, and daily specials
                  prepared by the same kitchen crew. Dine in or call ahead for
                  takeout.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="tel:+18088710822"
                    className="btn-primary"
                    style={{ textDecoration: "none" }}
                  >
                    <PhoneIcon size={14} />
                    Call to Reserve
                  </a>
                  <Link
                    to="/menu"
                    className="btn-outline"
                    style={{ textDecoration: "none" }}
                  >
                    View Menu
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&h=1000&fit=crop&q=80"
                  alt="Fresh sushi platter with nigiri and sashimi"
                  width={800}
                  height={1000}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full object-cover"
                  style={{ aspectRatio: "4/5" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Info strip */}
        <section className="border-y-2 border-ink">
          <div className="mx-auto max-w-6xl px-6 py-6">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8 text-center">
              <div>
                <p className="font-heading text-2xl font-bold text-ink">Maui</p>
                <p className="text-muted text-sm mt-1">Kahului Location</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-ink">
                  Daily
                </p>
                <p className="text-muted text-sm mt-1">Fresh Fish Delivery</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-ink">
                  Lunch
                </p>
                <p className="text-muted text-sm mt-1">Specials from 11 AM</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-ink">
                  Takeout
                </p>
                <p className="text-muted text-sm mt-1">Call Ahead Ready</p>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="section-label mb-3">From the Kitchen</p>
            <h2
              className="font-heading font-bold text-ink mb-12"
              style={{
                fontSize: "clamp(2rem, 1.2rem + 3vw, 3.5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
              }}
            >
              What we serve.
            </h2>

            <div className="grid gap-10 md:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="group"
                >
                  <div className="overflow-hidden mb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ aspectRatio: "3/2" }}
                    />
                  </div>
                  <h3
                    className="font-heading font-bold text-ink mb-2"
                    style={{
                      fontSize: "clamp(1.3rem, 1rem + 1.2vw, 2rem)",
                      lineHeight: 1.1,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-muted leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/menu"
                className="btn-outline"
                style={{ textDecoration: "none" }}
              >
                Full Menu
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Editorial divider */}
        <div className="mx-auto max-w-6xl px-6">
          <hr className="editorial-divider" />
        </div>

        {/* About preview */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-8 md:grid-cols-2 md:gap-16 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&q=80"
                  alt="Interior of a Japanese restaurant with warm lighting"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full object-cover"
                  style={{ aspectRatio: "4/3" }}
                />
              </div>
              <div>
                <p className="section-label mb-3">About Matsu</p>
                <h2
                  className="font-heading font-bold text-ink mb-6"
                  style={{
                    fontSize: "clamp(2rem, 1.2rem + 3vw, 3.5rem)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.03em",
                  }}
                >
                  A neighborhood table.
                </h2>
                <p className="text-muted text-lg leading-relaxed mb-4">
                  Restaurant Matsu sits on Alamaha Street in central Kahului.
                  The name means "pine" in Japanese, a symbol of endurance and
                  good fortune. The kitchen runs the same way every day: fresh
                  fish in the morning, rice prepared in house, sauces made from
                  the same recipes.
                </p>
                <p className="text-muted leading-relaxed mb-6">
                  Locals stop in for lunch specials. Families come for dinner.
                  Visitors find it through word of mouth. The menu is
                  straightforward. The portions are honest. The hospitality is
                  warm.
                </p>
                <Link
                  to="/about"
                  className="btn-outline"
                  style={{ textDecoration: "none" }}
                >
                  Our Story
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-surface-raised py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="section-label mb-3">What Guests Say</p>
            <h2
              className="font-heading font-bold text-ink mb-12"
              style={{
                fontSize: "clamp(2rem, 1.2rem + 3vw, 3.5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
              }}
            >
              From the table.
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="border-t-2 border-ink pt-6"
                >
                  <p className="font-accent text-lg italic text-ink leading-relaxed mb-4">
                    "{t.text}"
                  </p>
                  <footer className="text-sm text-muted">
                    <strong className="text-ink font-semibold">{t.name}</strong>
                    <br />
                    {t.detail}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Location + CTA */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <p className="section-label mb-3">Visit Us</p>
            <h2
              className="font-heading font-bold text-ink mb-6"
              style={{
                fontSize: "clamp(2rem, 1.2rem + 3vw, 3rem)",
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              161 Alamaha Street, Kahului.
            </h2>
            <p className="text-muted text-lg mb-3">
              Open Monday through Saturday, 11 AM to 9 PM. Sunday until 8 PM.
            </p>
            <p className="text-muted mb-8">
              Walk-ins welcome. Call ahead for large parties or takeout orders.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+18088710822"
                className="btn-primary"
                style={{ textDecoration: "none" }}
              >
                <PhoneIcon size={14} />
                (808) 871-0822
              </a>
              <a
                href="https://maps.google.com/?cid=11963835650579889741"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ textDecoration: "none" }}
              >
                <MapPin size={14} />
                Get Directions
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
