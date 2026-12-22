export interface SignatureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
  video?: string;
  tag: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  video?: string;
  dietary?: ("V" | "GF" | "Chef's Pick" | "Signature")[];
}

export interface MenuCategory {
  id: string;
  label: string;
  tagline: string;
  items: MenuItem[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export const CAFE_INFO = {
  name: "Pranita Cafe",
  monogram: "PC",
  tagline: "Velvet Mornings & Artisanal Brunch",
  address: "Kunraghat, Near AIIMS, Gorakhpur, Uttar Pradesh 273008",
  hours: [
    { day: "Tue – Fri", time: "8:30 AM – 6:30 PM" },
    { day: "Sat – Sun", time: "8:00 AM – 8:00 PM" },
    { day: "Monday", time: "Closed for Roasting" },
  ],
  phone: "+91 98200 45120",
  email: "concierge@pranitacafe.com",
  instagram: "@pranitacafe",
};

export const SIGNATURE_HIGHLIGHTS: SignatureItem[] = [
  {
    id: "truffle-benedict",
    title: "Black Truffle Brioche Benedict",
    subtitle: "Signature Brunch",
    description:
      "Slow-poached organic eggs over toasted cultured-butter brioche, prosciutto crisp, and velvety Perigord truffle hollandaise.",
    price: "₹890",
    image: "/images/signature-benedict.jpg",
    video: "/videos/benedict.mp4",
    tag: "Chef's Signature",
  },
  {
    id: "velvet-espresso",
    title: "Velvet Rose Espresso Elixir",
    subtitle: "Single-Origin Pour",
    description:
      "Double ristretto of Ethiopian Yirgacheffe shaken with Damascus rose reduction, blood orange bitters, and chilled botanical tonic.",
    price: "₹460",
    image: "/images/signature-coffee.jpg",
    video: "/videos/elixir.mp4",
    tag: "House Exclusive",
  },
  {
    id: "burgundy-entremet",
    title: "Crimson Raspberry & Gold Tart",
    subtitle: "Artisanal Patisserie",
    description:
      "70% Valrhona dark chocolate ganache layered with tart crimson raspberry coulis, caramelized feuilletine, and 24k edible gold leaf.",
    price: "₹640",
    image: "/images/signature-pastry.jpg",
    video: "/videos/tart.mp4",
    tag: "Limited Daily",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "brunch",
    label: "Signature Brunch",
    tagline: "Served all day until 4:30 PM with house-baked sourdough & brioche",
    items: [
      {
        id: "b1",
        name: "Black Truffle Brioche Benedict",
        description:
          "Two poached farm eggs, seared prosciutto or wild mushrooms, cultured brioche, shaved black truffle hollandaise.",
        price: "₹890",
        image: "/images/signature-benedict.jpg",
        video: "/videos/benedict.mp4",
        dietary: ["Chef's Pick"],
      },
      {
        id: "b2",
        name: "Whipped Ricotta & Fig Tartine",
        description:
          "Charred country sourdough, lemon-thyme ricotta, caramelized black figs, toasted pistachios, wildflower honey.",
        price: "₹720",
        image: "/images/menu-burrata.jpg",
        dietary: ["V"],
      },
      {
        id: "b3",
        name: "Saffron Shakshuka Royal",
        description:
          "Slow-simmered San Marzano tomatoes, Kashmiri saffron, baked eggs, aged feta crumble, warm za'atar pita.",
        price: "₹760",
        image: "/images/menu-shakshuka.jpg",
        dietary: ["V", "Signature"],
      },
      {
        id: "b4",
        name: "Smoked Salmon & Caviar Rösti",
        description:
          "Crisp potato rösti, Norwegian smoked salmon, crème fraîche, pickled shallots, dill oil, trout roe.",
        price: "₹980",
        image: "/images/signature-benedict.jpg",
        dietary: ["GF"],
      },
      {
        id: "b5",
        name: "Caramelized Brioche French Toast",
        description:
          "Thick-cut vanilla bean brioche, mascarpone chantilly, macerated burgundy berries, roasted hazelnut praline.",
        price: "₹690",
        image: "/images/signature-pastry.jpg",
        dietary: ["V", "Chef's Pick"],
      },
      {
        id: "b6",
        name: "Herb-Crusted Avocado & Dukkah",
        description:
          "Smashed Hass avocado, soft-boiled heritage egg, toasted almond dukkah, pomegranate molasses, micro cilantro.",
        price: "₹660",
        image: "/images/menu-shakshuka.jpg",
        dietary: ["V"],
      },
    ],
  },
  {
    id: "coffee",
    label: "Coffee & Elixirs",
    tagline: "Small-batch micro-lots roasted weekly & botanical zero-proof pours",
    items: [
      {
        id: "c1",
        name: "Velvet Rose Espresso Elixir",
        description:
          "Ethiopian double ristretto, Damascus rose reduction, blood orange zest, artisanal tonic over hand-carved crystal ice.",
        price: "₹460",
        image: "/images/signature-coffee.jpg",
        video: "/videos/elixir.mp4",
        dietary: ["Signature"],
      },
      {
        id: "c2",
        name: "Madagascar Vanilla Cortado",
        description:
          "Silky double espresso balanced with textured Jersey milk and house-steeped Madagascar bourbon vanilla.",
        price: "₹360",
        image: "/images/hero-brunch.jpg",
        dietary: ["V"],
      },
      {
        id: "c3",
        name: "24-Hour Kyoto Cold Brew",
        description:
          "Slow-dripped single-origin Chikmagalur Peaberry, dark cocoa and roasted cherry notes, served neat or with oat cream.",
        price: "₹420",
        image: "/images/signature-coffee.jpg",
        dietary: ["V", "GF"],
      },
      {
        id: "c4",
        name: "Spiced Cardamom & Saffron Latte",
        description:
          "Velvety espresso infused with green Malabar cardamom, Kashmiri saffron threads, and demerara foam.",
        price: "₹410",
        image: "/images/hero-brunch.jpg",
        dietary: ["V", "Chef's Pick"],
      },
      {
        id: "c5",
        name: "Burgundy Hibiscus & Berry Spritzer",
        description:
          "Cold-steeped crimson hibiscus, muddled blackberry, rosemary sprig, sparkling mineral water.",
        price: "₹390",
        image: "/images/signature-coffee.jpg",
        dietary: ["V", "GF"],
      },
      {
        id: "c6",
        name: "V60 Single-Origin Pour Over",
        description:
          "Hand-poured to order at 93°C. Ask your barista for today's rotating Gesha or Bourbon micro-lot.",
        price: "₹480",
        image: "/images/hero-brunch.jpg",
        dietary: ["V", "GF"],
      },
    ],
  },
  {
    id: "patisserie",
    label: "Patisserie",
    tagline: "Laminated French-technique pastries baked fresh every morning at 6 AM",
    items: [
      {
        id: "p1",
        name: "Crimson Raspberry & Gold Tart",
        description:
          "70% Valrhona Guanaja dark chocolate ganache, tart raspberry coulis, hazelnut sablé, 24k gold leaf.",
        price: "₹640",
        image: "/images/signature-pastry.jpg",
        video: "/videos/tart.mp4",
        dietary: ["V", "Signature"],
      },
      {
        id: "p2",
        name: "Cultured Butter Croissant",
        description:
          "72-hour cold-fermented French Normandy butter lamination with honeycomb crumb and crisp golden crust.",
        price: "₹340",
        image: "/images/signature-pastry.jpg",
        dietary: ["V"],
      },
      {
        id: "p3",
        name: "Black Sesame & Pistachio Pain Suisse",
        description:
          "Crisp layered pastry filled with roasted Iranian pistachio frangipane and toasted black sesame glaze.",
        price: "₹460",
        image: "/images/signature-pastry.jpg",
        dietary: ["V", "Chef's Pick"],
      },
      {
        id: "p4",
        name: "Burnt Basque Vanilla Cheesecake",
        description:
          "Caramelized crust with a molten Tahitian vanilla bean center, served with warm sour cherry compote.",
        price: "₹580",
        image: "/images/signature-pastry.jpg",
        dietary: ["V", "GF"],
      },
    ],
  },
  {
    id: "grazing",
    label: "Afternoon Grazing",
    tagline: "Elevated small plates crafted for unhurried late-afternoon conversations",
    items: [
      {
        id: "g1",
        name: "Burrata, Roasted Grape & Balsamic",
        description:
          "Creamy Pugliese burrata, blistered red grapes, 12-year aged Modena balsamic, grilled focaccia soldiers.",
        price: "₹840",
        image: "/images/menu-burrata.jpg",
        dietary: ["V", "Chef's Pick"],
      },
      {
        id: "g2",
        name: "Truffle & Gruyère Croque Monsieur",
        description:
          "Sourdough pain de mie, aged Gruyère, nutmeg béchamel, black truffle oil, cornichons.",
        price: "₹780",
        image: "/images/signature-benedict.jpg",
        dietary: ["V"],
      },
      {
        id: "g3",
        name: "Crispy Polenta & Wild Mushroom Ragout",
        description:
          "Parmesan-herb polenta fries, sautéed porcini and shiitake jus, aged pecorino snow.",
        price: "₹690",
        image: "/images/menu-shakshuka.jpg",
        dietary: ["V", "GF"],
      },
      {
        id: "g4",
        name: "Pranita Artisan Cheese Board",
        description:
          "Curated trio of aged Comté, Brie de Meaux, and goat chèvre with honeycomb, walnuts, and seeded lavash.",
        price: "₹1,250",
        image: "/images/menu-burrata.jpg",
        dietary: ["V", "Signature"],
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The burgundy velvet booths and moody lighting make Pranita Cafe feel like a hidden Parisian salon. Their Truffle Brioche Benedict is unmatched in the city.",
    author: "Aarav Mehta",
    role: "Architectural Digest Contributor",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Finally a brunch spot that takes specialty coffee as seriously as fine dining. The Velvet Rose Espresso Elixir paired with the Raspberry Gold Tart is pure magic.",
    author: "Rhea Kapoor",
    role: "Culinary Stylist",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Booked a Sunday courtyard table for an intimate celebration — impeccable pacing, warm hospitality, and the most photogenic plates we've ever had.",
    author: "Vikramaditya Sen",
    role: "Regular Guest",
    rating: 5,
  },
];
