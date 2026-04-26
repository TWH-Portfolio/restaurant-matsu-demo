import { Helmet } from "react-helmet-async";
import { Phone as PhoneIcon } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const menuCategories: MenuCategory[] = [
  {
    title: "Appetizers",
    items: [
      {
        name: "Edamame",
        description: "Steamed soybeans with sea salt.",
        price: "5",
      },
      {
        name: "Gyoza",
        description: "Pan-fried pork dumplings, six pieces. Served with ponzu.",
        price: "8",
      },
      {
        name: "Agedashi Tofu",
        description: "Lightly fried silken tofu in dashi broth with grated daikon.",
        price: "7",
      },
      {
        name: "Tempura",
        description: "Shrimp and seasonal vegetables, lightly battered.",
        price: "12",
      },
    ],
  },
  {
    title: "Sushi & Sashimi",
    items: [
      {
        name: "Nigiri Sampler",
        description: "Chef's selection, eight pieces. Tuna, salmon, hamachi, ebi, and more.",
        price: "22",
      },
      {
        name: "Sashimi Platter",
        description: "Twelve slices of the day's freshest fish. Served with shiso and wasabi.",
        price: "28",
      },
      {
        name: "Chirashi Bowl",
        description: "Assorted sashimi over seasoned sushi rice with tamago and pickled ginger.",
        price: "24",
      },
      {
        name: "California Roll",
        description: "Crab, avocado, cucumber. Eight pieces.",
        price: "10",
      },
      {
        name: "Spicy Tuna Roll",
        description: "Tuna, spicy mayo, green onion. Eight pieces.",
        price: "12",
      },
    ],
  },
  {
    title: "Donburi",
    items: [
      {
        name: "Chicken Katsu Don",
        description:
          "Panko-crusted chicken cutlet over rice with egg, onion, and katsu sauce.",
        price: "14",
      },
      {
        name: "Beef Gyudon",
        description: "Thinly sliced beef simmered with onion and sweet soy over rice.",
        price: "15",
      },
      {
        name: "Salmon Teriyaki Don",
        description: "Grilled salmon fillet glazed with house teriyaki over rice.",
        price: "16",
      },
    ],
  },
  {
    title: "Noodles",
    items: [
      {
        name: "Tonkotsu Ramen",
        description:
          "Rich pork bone broth, chashu, soft egg, nori, green onion, and thin noodles.",
        price: "16",
      },
      {
        name: "Tempura Udon",
        description: "Thick wheat noodles in dashi broth with shrimp and vegetable tempura.",
        price: "14",
      },
      {
        name: "Cold Soba",
        description: "Buckwheat noodles served chilled with tsuyu dipping sauce and wasabi.",
        price: "12",
      },
    ],
  },
  {
    title: "Bento Boxes",
    items: [
      {
        name: "Matsu Bento",
        description:
          "Choose a main (teriyaki chicken, salmon, or tonkatsu). Comes with rice, miso soup, salad, and two sides.",
        price: "18",
      },
      {
        name: "Sashimi Bento",
        description: "Six pieces of sashimi with rice, miso soup, salad, and pickles.",
        price: "22",
      },
    ],
  },
  {
    title: "Lunch Specials (11 AM - 2 PM)",
    items: [
      {
        name: "Mini Donburi + Udon Combo",
        description: "Half-size donburi paired with a small udon.",
        price: "13",
      },
      {
        name: "Lunch Sushi Set",
        description: "Six pieces of nigiri, a California roll, and miso soup.",
        price: "16",
      },
      {
        name: "Daily Plate Lunch",
        description:
          "Rotating selection. Ask your server. Comes with rice and macaroni salad.",
        price: "12",
      },
    ],
  },
];

export default function Menu() {
  return (
    <>
      <Helmet>
        <title>Menu | Restaurant Matsu, Kahului, Maui</title>
        <meta
          name="description"
          content="Full menu at Restaurant Matsu in Kahului, Maui. Sushi, sashimi, ramen, donburi, bento boxes, and daily lunch specials. Dine in or takeout."
        />
      </Helmet>

      <main className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="section-label mb-3">The Menu</p>
          <h1
            className="font-heading font-bold text-ink mb-4"
            style={{
              fontSize: "clamp(2.5rem, 1.5rem + 5vw, 5rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
            }}
          >
            Straightforward Japanese.
          </h1>
          <p className="text-muted text-lg max-w-xl mb-12 leading-relaxed">
            Everything is made in house. Fish arrives daily. Prices reflect the
            cost of quality ingredients prepared honestly. Ask your server about
            seasonal additions.
          </p>

          {menuCategories.map((category) => (
            <div key={category.title} className="mb-14">
              <h2
                className="font-heading font-bold text-ink mb-6 pb-3 border-b-2 border-ink"
                style={{
                  fontSize: "clamp(1.5rem, 1rem + 2vw, 2.5rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                }}
              >
                {category.title}
              </h2>
              <div className="flex flex-col gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex justify-between items-start gap-4"
                  >
                    <div className="flex-1">
                      <h3 className="font-body text-ink font-semibold text-lg">
                        {item.name}
                      </h3>
                      <p className="text-muted text-sm mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <p className="font-heading text-ink font-bold text-lg shrink-0">
                      ${item.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="border-t-2 border-ink pt-8 mt-8 text-center">
            <p className="text-muted mb-4">
              Prices subject to change. Consuming raw fish may increase your risk
              of foodborne illness.
            </p>
            <a
              href="tel:+18088710822"
              className="btn-primary"
              style={{ textDecoration: "none" }}
            >
              <PhoneIcon size={14} />
              Call for Takeout
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
