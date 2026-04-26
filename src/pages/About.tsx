import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";

const values = [
  {
    heading: "Fresh every morning",
    body: "Fish delivered daily from trusted suppliers. Nothing sits. The sushi case is restocked before each service.",
  },
  {
    heading: "Same crew, same kitchen",
    body: "Consistency comes from the people, not a recipe binder. The kitchen team has worked together for years. They know the menu by feel.",
  },
  {
    heading: "Honest portions",
    body: "A lunch plate should fill you up. A sashimi platter should look generous. Matsu portions reflect what we would want to eat ourselves.",
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About | Restaurant Matsu, Kahului, Maui</title>
        <meta
          name="description"
          content="The story behind Restaurant Matsu in Kahului, Maui. A neighborhood Japanese restaurant serving fresh sushi, noodles, and traditional dishes on Alamaha Street."
        />
      </Helmet>

      <main className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-6xl px-6">
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <p className="section-label mb-3">About</p>
            <h1
              className="font-heading font-bold text-ink mb-6"
              style={{
                fontSize: "clamp(2.5rem, 1.5rem + 5vw, 5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
              }}
            >
              Matsu means pine.
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-4">
              In Japanese culture, the pine tree stands for endurance, longevity,
              and steady growth. It stays green through every season. That is the
              idea behind Restaurant Matsu: a place that shows up the same way
              every day.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              The restaurant sits on Alamaha Street in Kahului, a working part of
              Maui where locals eat. The menu is rooted in traditional Japanese
              cooking: sushi, sashimi, noodle soups, rice bowls, and combination
              plates. The ingredients are fresh. The preparation is careful. The
              atmosphere is welcoming and unpretentious.
            </p>
          </div>

          {/* Full-width photo */}
          <div className="mb-16">
            <img
              src="https://images.unsplash.com/photo-1540914124281-342587941389?w=1200&h=500&fit=crop&q=80"
              alt="Japanese chef preparing sushi with precision"
              width={1200}
              height={500}
              loading="lazy"
              className="w-full object-cover"
              style={{ aspectRatio: "12/5" }}
            />
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2
              className="font-heading font-bold text-ink mb-10"
              style={{
                fontSize: "clamp(2rem, 1.2rem + 3vw, 3.5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
              }}
            >
              How we run the kitchen.
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {values.map((v) => (
                <div
                  key={v.heading}
                  className="border-t-2 border-ink pt-6"
                >
                  <h3
                    className="font-heading font-bold text-ink mb-3"
                    style={{
                      fontSize: "clamp(1.3rem, 1rem + 1vw, 1.75rem)",
                      lineHeight: 1.1,
                    }}
                  >
                    {v.heading}
                  </h3>
                  <p className="text-muted leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Community */}
          <div className="grid gap-8 md:grid-cols-2 md:gap-16 items-center mb-16">
            <div>
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop&q=80"
                alt="Warm restaurant interior with guests dining"
                width={800}
                height={600}
                loading="lazy"
                className="w-full object-cover"
                style={{ aspectRatio: "4/3" }}
              />
            </div>
            <div>
              <h2
                className="font-heading font-bold text-ink mb-6"
                style={{
                  fontSize: "clamp(2rem, 1.2rem + 3vw, 3rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                }}
              >
                Kahului's table.
              </h2>
              <p className="text-muted text-lg leading-relaxed mb-4">
                Matsu is a neighborhood restaurant. Construction crews come in
                for the plate lunch. Families celebrate birthdays with sashimi
                platters. Visitors stumble in from the airport, hungry and
                grateful. Everyone eats at the same counter, at the same tables.
              </p>
              <p className="text-muted leading-relaxed mb-6">
                The food is prepared with the same attention whether it is a $12
                lunch special or a $28 sashimi platter. That is not a philosophy.
                That is just how a kitchen should work.
              </p>
              <Link
                to="/contact"
                className="btn-outline"
                style={{ textDecoration: "none" }}
              >
                Get in Touch
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
