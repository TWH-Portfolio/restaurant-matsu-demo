import { Helmet } from "react-helmet-async";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=600&fit=crop&q=80",
    alt: "Nigiri sushi platter arranged on a wooden board",
    span: false,
  },
  {
    src: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600&h=600&fit=crop&q=80",
    alt: "Freshly rolled maki sushi with salmon and avocado",
    span: false,
  },
  {
    src: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&h=600&fit=crop&q=80",
    alt: "Steaming bowl of tonkotsu ramen with chashu and soft egg",
    span: true,
  },
  {
    src: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=600&h=600&fit=crop&q=80",
    alt: "Japanese bento box with teriyaki chicken and rice",
    span: false,
  },
  {
    src: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&h=600&fit=crop&q=80",
    alt: "Assorted sashimi with shiso leaf and wasabi",
    span: false,
  },
  {
    src: "https://images.unsplash.com/photo-1540914124281-342587941389?w=900&h=600&fit=crop&q=80",
    alt: "Chef slicing fish at the sushi counter",
    span: true,
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=600&fit=crop&q=80",
    alt: "Restaurant interior with warm ambient lighting",
    span: false,
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=600&fit=crop&q=80",
    alt: "Tempura shrimp with dipping sauce",
    span: false,
  },
];

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | Restaurant Matsu, Kahului, Maui</title>
        <meta
          name="description"
          content="Photos of dishes and dining at Restaurant Matsu in Kahului, Maui. Fresh sushi, ramen, bento boxes, and the restaurant atmosphere."
        />
      </Helmet>

      <main className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="section-label mb-3">Gallery</p>
          <h1
            className="font-heading font-bold text-ink mb-4"
            style={{
              fontSize: "clamp(2.5rem, 1.5rem + 5vw, 5rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
            }}
          >
            From the kitchen to the table.
          </h1>
          <p className="text-muted text-lg max-w-xl mb-12 leading-relaxed">
            What a meal at Matsu looks like. Prepared fresh, plated with care,
            served without fuss.
          </p>

          <div className="grid grid-cols-2 gap-2 md:gap-3">
            {photos.map((photo) => (
              <div
                key={photo.src}
                className={`overflow-hidden group ${
                  photo.span ? "col-span-2" : ""
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.span ? 900 : 600}
                  height={600}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{
                    aspectRatio: photo.span ? "3/2" : "1/1",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
