export interface ProductReview {
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  sku: string;
  image: string;
  shortDescription: string;
  description: string;
  materials: string[];
  dimensions: string;
  features: string[];
  reviews: ProductReview[];
}

export const categories = [
  "All",
  "Furniture",
  "Electronics",
  "Accessories",
  "Lighting",
  "Storage",
  "Office Supplies",
] as const;

export type Category = (typeof categories)[number];

export const products: Product[] = [
  {
    id: 1,
    name: "Herman Miller Aeron Ergonomic Chair",
    category: "Furniture",
    price: 1595,
    stock: 15,
    rating: 4.8,
    sku: "AER1B23DWALPG1G1G1BBBK23103",
    image: "https://m.media-amazon.com/images/I/71YxVnTRbOL.jpg",
    shortDescription: "Iconic ergonomic office chair for all-day comfort.",
    description:
      "The Herman Miller Aeron is the gold standard in ergonomic seating. Featuring 8Z Pellicle mesh for breathability, PostureFit SL back support, and fully adjustable arms, it adapts to your body for all-day comfort. Its graphite frame and base, along with a waterfall front edge, reduce pressure on your legs. Ideal for long hours at the desk.",
    materials: ["8Z Pellicle Mesh", "Graphite Frame", "Recycled Aluminum Base"],
    dimensions: '41"H x 27"W x 16.75"D',
    features: [
      "8Z Pellicle mesh seat and back",
      "PostureFit SL back support",
      "Fully adjustable arms",
      "Tilt limiter and seat angle adjustment",
      "Eco-friendly design",
    ],
    reviews: [
      {
        author: "Jane D.",
        rating: 5,
        date: "2024-03-12",
        comment:
          "Absolutely the best chair for long workdays. My back pain is gone!",
      },
      {
        author: "Mike S.",
        rating: 5,
        date: "2024-02-28",
        comment:
          "Expensive, but worth every dollar for the comfort and support.",
      },
    ],
  },
  {
    id: 2,
    name: "Fully Jarvis Bamboo Standing Desk",
    category: "Furniture",
    price: 599,
    stock: 8,
    rating: 4.7,
    sku: "JBRD-BMB-6072",
    image:
      "https://images.hermanmiller.group/m/c1fc432afbc8aec0/W-FUL_2542428_100401245_bamboo_white_rectangle_a.png?trim=auto&trim-sd=1&blend-mode=darken&blend=fafafa&bg=fafafa&auto=format&w=2500&h=2500&q=60&fit=fill&fill=solid",
    shortDescription: "Height-adjustable desk with sustainable bamboo top.",
    description:
      "The Fully Jarvis Bamboo Standing Desk features a sustainably sourced bamboo top and a sturdy steel frame. With programmable height presets, it transitions smoothly from sitting to standing. The desk is GREENGUARD Gold certified and supports up to 350 lbs, making it perfect for any workspace.",
    materials: ["Bamboo Top", "Powder-Coated Steel Frame"],
    dimensions: '60"W x 30"D x 25.5–51.1"H',
    features: [
      "Sustainably sourced bamboo top",
      "Programmable height presets",
      "350 lb lifting capacity",
      "Quiet motor",
      "GREENGUARD Gold certified",
    ],
    reviews: [
      {
        author: "Alex P.",
        rating: 5,
        date: "2024-01-15",
        comment:
          "Love the smooth height adjustment and eco-friendly materials.",
      },
      {
        author: "Sam R.",
        rating: 5,
        date: "2024-02-10",
        comment: "Solid build and easy to assemble. Highly recommend.",
      },
    ],
  },
  {
    id: 3,
    name: "Logitech MK850 Performance Wireless Keyboard and Mouse Combo",
    category: "Electronics",
    price: 89,
    stock: 45,
    rating: 4.6,
    sku: "920-008219",
    image:
      "https://www.logitech.com/content/dam/logitech/en/products/combos/mk850-keyboard-mouse/gallery/mk850-gallery-1-new.png",
    shortDescription: "Wireless keyboard and mouse combo for productivity.",
    description:
      "The Logitech MK850 Combo offers a full-size keyboard with cushioned palm rest and a contoured mouse for all-day comfort. Connect up to three devices via Bluetooth or USB receiver. The combo features easy-switch buttons, long battery life, and quiet keys for a seamless workflow.",
    materials: ["ABS Plastic", "Rubber Palm Rest"],
    dimensions: 'Keyboard: 17.0" x 8.3" x 1.1"; Mouse: 4.9" x 3.0" x 2.0"',
    features: [
      "Multi-device connectivity",
      "Cushioned palm rest",
      "Contoured mouse",
      "Long battery life",
      "Quiet keys",
    ],
    reviews: [
      {
        author: "Linda W.",
        rating: 5,
        date: "2024-03-01",
        comment:
          "Great for switching between my laptop and tablet. Comfortable and reliable.",
      },
      {
        author: "Chris T.",
        rating: 5,
        date: "2024-02-20",
        comment: "Keys are quiet and the mouse fits perfectly in my hand.",
      },
    ],
  },
  {
    id: 4,
    name: "Fujitsu ScanSnap iX1600",
    category: "Electronics",
    price: 429,
    stock: 12,
    rating: 4.7,
    sku: "PA03770-B635",
    image:
      "https://www.pfu-ca.ricoh.com/-/media/project/scanners-pci/products/scansnap-ix1600/r_ix1600_front.jpg",
    shortDescription: "Fast desktop scanner with touchscreen and Wi-Fi.",
    description:
      "The ScanSnap iX1600 is a high-speed document scanner with a 4.3-inch touchscreen and Wi-Fi connectivity. It scans up to 40 pages per minute, supports multiple users, and offers one-touch shortcuts for workflows. Ideal for home offices and small businesses.",
    materials: ["Plastic", "Electronic Components"],
    dimensions: '11.5" x 6.0" x 6.3"',
    features: [
      "4.3-inch touchscreen",
      "Wi-Fi and USB connectivity",
      "40 ppm scan speed",
      "One-touch shortcuts",
      "Multi-user support",
    ],
    reviews: [
      {
        author: "Patricia H.",
        rating: 5,
        date: "2024-03-05",
        comment:
          "Super fast and easy to use. The touchscreen is a game changer.",
      },
      {
        author: "George K.",
        rating: 5,
        date: "2024-02-18",
        comment: "Perfect for my home office. Scans are crisp and clear.",
      },
    ],
  },
  {
    id: 5,
    name: "Dacasso Classic Black Leather 5-Piece Desk Set",
    category: "Accessories",
    price: 459,
    stock: 67,
    rating: 4.8,
    sku: "A1001",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGJr7wddHd5RtWVEARVHV6b9qTuBm72ye89A&s",
    shortDescription: "Luxury leather desk set for executive workspaces.",
    description:
      "This Dacasso 5-piece set includes a desk pad, letter tray, pencil cup, memo holder, and business card holder, all crafted from top-grain leather. The set adds a touch of sophistication and organization to any executive desk.",
    materials: ["Top-Grain Leather", "Felt Bottoms", "Wood Core"],
    dimensions: 'Desk pad: 34" x 20"',
    features: [
      "Top-grain leather construction",
      "5-piece set",
      "Elegant and durable",
      "Protective felt bottoms",
      "Perfect for executive desks",
    ],
    reviews: [
      {
        author: "Rachel M.",
        rating: 5,
        date: "2024-03-10",
        comment: "Beautiful set, very high quality. My desk looks amazing!",
      },
      {
        author: "Tom B.",
        rating: 5,
        date: "2024-02-22",
        comment: "Great value for a luxury set.",
      },
    ],
  },
  {
    id: 6,
    name: "BenQ e-Reading LED Desk Lamp",
    category: "Lighting",
    price: 229,
    stock: 34,
    rating: 4.7,
    sku: "AR16_D",
    image: "https://m.media-amazon.com/images/I/31XIQIt9sJL._UF894,1000_QL80_.jpg",
    shortDescription: "Wide, adjustable LED desk lamp for eye comfort.",
    description:
      "The BenQ e-Reading Lamp features a wide curved LED panel for even illumination, touch controls, and adjustable color temperature. Its flexible swing arm and auto-dimming mode make it ideal for reading, working, or crafting.",
    materials: ["Aluminum Alloy", "Polycarbonate", "LED"],
    dimensions: '23.2" x 8.7" x 24.6"',
    features: [
      "Wide curved LED panel",
      "Adjustable color temperature",
      "Auto-dimming mode",
      "Touch controls",
      "Flexible swing arm",
    ],
    reviews: [
      {
        author: "Sophie L.",
        rating: 5,
        date: "2024-03-08",
        comment: "Covers my whole desk with soft light. Love the design!",
      },
      {
        author: "Kevin J.",
        rating: 5,
        date: "2024-02-25",
        comment: "Easy to adjust and very sturdy.",
      },
    ],
  },
  {
    id: 7,
    name: "Lorell 2-Drawer Mobile File Cabinet",
    category: "Storage",
    price: 83,
    stock: 23,
    rating: 4.5,
    sku: "LLR16872",
    image: "https://m.media-amazon.com/images/I/61l+p4W7JfL._UF894,1000_QL80_.jpg",
    shortDescription: "Steel file cabinet with two drawers and casters.",
    description:
      "The Lorell 2-Drawer Mobile File Cabinet is made of durable steel and features two smooth-glide drawers for letter-size files. Its compact design and four casters make it easy to move and fit under most desks.",
    materials: ["Steel", "Plastic Casters"],
    dimensions: '24"H x 14.3"W x 18"D',
    features: [
      "Durable steel construction",
      "Two smooth-glide drawers",
      "Four casters for mobility",
      "Fits under most desks",
      "Lockable drawers",
    ],
    reviews: [
      {
        author: "Derek F.",
        rating: 5,
        date: "2024-03-03",
        comment: "Solid and easy to move. Fits perfectly under my desk.",
      },
      {
        author: "Emily Z.",
        rating: 4,
        date: "2024-02-19",
        comment: "Good value and sturdy build.",
      },
    ],
  },
  {
    id: 8,
    name: "Quartet Magnetic Whiteboard, 36 x 24",
    category: "Office Supplies",
    price: 62,
    stock: 18,
    rating: 4.4,
    sku: "QRT2545",
    image: "/images/whiteboard.svg",
    shortDescription:
      "Magnetic whiteboard with aluminum frame for office or home.",
    description:
      "This Quartet whiteboard features a smooth magnetic surface for easy writing and erasing. The aluminum frame is lightweight yet sturdy, and the board comes with mounting hardware and a marker tray. Ideal for offices, classrooms, or home use.",
    materials: ["Magnetic Steel Surface", "Aluminum Frame", "Plastic Tray"],
    dimensions: '36"W x 24"H',
    features: [
      "Smooth magnetic surface",
      "Lightweight aluminum frame",
      "Includes mounting hardware",
      "Marker tray included",
      "Easy to erase",
    ],
    reviews: [
      {
        author: "Nina G.",
        rating: 5,
        date: "2024-03-06",
        comment: "Great size and easy to mount. Wipes clean every time.",
      },
      {
        author: "Oscar V.",
        rating: 4,
        date: "2024-02-21",
        comment: "Good value for the price.",
      },
    ],
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product): Product[] {
  return products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
}
