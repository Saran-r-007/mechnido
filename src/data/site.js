export const company = {
  name: "MECHNIDO",
  legalName: "M/S MECHNIDO",
  tagline: "Shaping the Future of Mobility",
  established: "2018",
  city: "Coimbatore",
  region: "Tamil Nadu, India",
  address:
    "No: 25 / 1, SF No: 112, Ranga Layout II, Nallampalyam, Ganapathy, Coimbatore, Tamil Nadu 641006",
  phone: "+91 90473 63963",
  phoneRaw: "+919047363963",
  email: "info@mechnido.com",
  whatsapp: "919047363963",
  mapsUrl: "https://maps.app.goo.gl/sH2NBVeoGSfynSWy9",
  mapEmbed:
    "https://maps.google.com/maps?q=No%3A%2025%20%2F1%20Sf%20No%3A%20112%2C%20Ranga%20Layout%20II%2C%20Nallampalyam%2C%20Ganapathy%2C%20Coimbatore%2C%20Tamil%20Nadu%20641006&t=&z=16&ie=UTF8&iwloc=&output=embed",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/mechnido/?hl=en" },
    { label: "LinkedIn", href: "https://in.linkedin.com/company/mechnido" },
    { label: "Facebook", href: "https://www.facebook.com/mechnido/" },
    { label: "X", href: "https://twitter.com/mechnido" },
    { label: "YouTube", href: "https://www.youtube.com/@mechnido157" },
  ],
  policyLinks: [
    { label: "Privacy Policy", href: "https://www.mechnido.com/privacy-policy" },
    { label: "Legal Disclaimer", href: "https://www.mechnido.com/legal-disclaimer" },
    { label: "Terms & Conditions", href: "https://www.mechnido.com/terms-conditions" },
  ],
};

export const whatsappLink = (message = "Hello MECHNIDO, I would like to know more about your electric mobility products.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

export const mailtoLink = (
  subject = "Website enquiry — MECHNIDO",
  body = "Hello MECHNIDO,\n\nI would like to know more about your products.\n\nName:\nContact number:\n\nThank you."
) => `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
];

export const productMenu = [
  { label: "E-Loader overview", to: "/products#overview" },
  { label: "Interactive stage", to: "/products#interactive" },
  { label: "Studio view", to: "/products#turntable" },
  { label: "Colour variants", to: "/products#colours" },
  { label: "Film room", to: "/products#films" },
  { label: "Specifications", to: "/products#specifications" },
  { label: "Technical references", to: "/products#references" },
  { label: "Technical catalogue", to: "/products#technical-catalogue" },
];

export const colourOptions = [
  {
    id: "teal-yellow",
    name: "Teal-Yellow",
    body: "#0d7f7a",
    accent: "#f2d43d",
    glow: "#20bdb2",
    image: "images/vehicle/colour-teal.webp",
    video: "videos/colour-teal.mp4",
    note: "Deep teal body with a high-visibility yellow accent.",
  },
  {
    id: "grey-orange",
    name: "Grey-Orange",
    body: "#59615e",
    accent: "#ff7a2f",
    glow: "#ff8c4a",
    image: "images/vehicle/colour-grey-orange.webp",
    video: "videos/colour-grey-orange.mp4",
    note: "Industrial grey with a warm signal-orange accent.",
  },
  {
    id: "white-blue",
    name: "White-Blue",
    body: "#e7e9e3",
    accent: "#2e6bff",
    glow: "#5b8cff",
    image: "images/vehicle/colour-white-blue.webp",
    video: "videos/colour-white-blue.mp4",
    note: "Clean white body with an electric blue accent.",
  },
  {
    id: "red-black",
    name: "Red-Black",
    body: "#b72727",
    accent: "#151716",
    glow: "#ff4b3e",
    image: "images/vehicle/colour-red-black.webp",
    video: "videos/colour-red-black.mp4",
    note: "Confident red body with a blacked-out accent package.",
  },
  {
    id: "matte-black-yellow",
    name: "Matte Black-Yellow",
    body: "#1c1e1d",
    accent: "#f2d43d",
    glow: "#d8ff45",
    image: "images/vehicle/colour-matte-black.webp",
    video: "videos/colour-matte-black.mp4",
    note: "Matte black body with a sharp yellow highlight.",
  },
];

export const capabilityCards = [
  {
    number: "01",
    title: "EV product development",
    copy: "Mechnido describes a team of engineers, designers and visionaries developing electric vehicles with a focus on reliability and customer satisfaction.",
  },
  {
    number: "02",
    title: "Precision components",
    copy: "The company provides complete solutions for precision components and tools for manufacturers and the mould-making industry.",
  },
  {
    number: "03",
    title: "Design & fabrication",
    copy: "Mechnido's public company profile describes design and fabrication work across automotive parts and special-purpose machines.",
  },
  {
    number: "04",
    title: "Learning ecosystem",
    copy: "Through Seed, its edu-tech platform, Mechnido supports courses and events that help learners build practical, future-ready skills.",
  },
];

export const principles = [
  {
    title: "Innovation",
    copy: "We encourage change, always pursuing promising opportunities for clients, our partners and ourselves.",
  },
  {
    title: "Our Culture",
    copy: "We embrace diversity and foster a culture that promotes teamwork and inclusion to pursue a common goal.",
  },
  {
    title: "Partnership",
    copy: "We create the future by working together and with our clients in an atmosphere of trust and confidence.",
  },
  {
    title: "Integrity",
    copy: "At the heart of everything we do is an unshakable commitment to honesty, fairness and respect.",
  },
];

export const product = {
  name: "E-Loader",
  eyebrow: "MECHNIDO electric cargo platform",
  intro:
    "A working vehicle for a changing city. The MECHNIDO E-Loader is being shaped around the realities of everyday cargo movement — quiet electric operation, purposeful utility and a form that earns its place on the road.",
  disclaimer:
    "Vehicle visuals on this site are drawn from MECHNIDO's E-Loader catalogue. Final specifications, homologation details, availability and pricing are awaiting confirmation from Mechnido.",
  coloursNote:
    "The five colour variants are as presented in the E-Loader catalogue. Final production availability is subject to confirmation by Mechnido.",
  specNote:
    "Technical specifications compiled from verified MECHNIDO E-Loader product documentation and approved catalogue sheets.",
  specs: [
    { label: "Model", value: "MECHNIDO E-Loader" },
    { label: "Vehicle type", value: "3-Wheeler Electric Cargo Loader" },
    { label: "Motor", value: "BLDC Motor – 1.5 kW (60 V)" },
    { label: "Battery", value: "LFP (Lithium Iron Phosphate) – 60 V, 100 Ah" },
    { label: "Top Speed", value: "25 – 30 kmph" },
    { label: "Range", value: "80 – 120 km per charge" },
    { label: "Payload Capacity", value: "1,500 kg (1.5 Ton)" },
    { label: "Vehicle Weight", value: "500 kg" },
    { label: "Gross Vehicle Weight (GVW)", value: "2,000 kg" },
    { label: "Gradeability", value: "≥ 12°" },
    { label: "Charging Time", value: "≈ 4 – 5 hours (with suitable charger)" },
    { label: "Dimensions", value: "2,850 mm (L) × 1,200 mm (W) × 1,750 mm (H)" },
    { label: "Cargo Bed Options", value: "3 × 4 ft & 4 × 5 ft" },
    { label: "Braking & Suspension", value: "Front drum brake & telescopic suspension" },
  ],
  designThemes: [
    {
      kicker: "Utility",
      title: "Cargo-first thinking",
      copy: "A form and layout intended to make the working day simpler. Final load-area dimensions and payload figures are pending company confirmation.",
    },
    {
      kicker: "Energy",
      title: "Electric architecture",
      copy: "A battery-electric direction for quieter, cleaner last-mile movement. Powertrain and charging specifications are not yet published.",
    },
    {
      kicker: "Longevity",
      title: "Serviceable by design",
      copy: "An engineering ambition shaped by Mechnido's precision-manufacturing background. Service intervals and warranty terms are awaiting confirmation.",
    },
    {
      kicker: "Scale",
      title: "Fleet-ready ambition",
      copy: "Designed to be considered for business fleets and everyday operators. Availability, pricing and fleet programmes are yet to be announced.",
    },
  ],
};

export const films = [
  {
    id: "reveal",
    index: "01",
    title: "E-Loader — First Light",
    category: "Hero reveal",
    poster: "video-posters/e-loader-reveal.svg",
    src: "",
    duration: "00:30",
    description:
      "A low, cinematic reveal in a dark studio. The E-Loader emerges from shadow as the MECHNIDO mark catches a single strip of light.",
  },
  {
    id: "drive",
    index: "02",
    title: "E-Loader — City Current",
    category: "Driving film",
    poster: "video-posters/e-loader-city.svg",
    src: "",
    duration: "00:45",
    description:
      "An early-morning run through Coimbatore. Quiet electric torque, changing light and the rhythm of a working city.",
  },
  {
    id: "detail",
    index: "03",
    title: "E-Loader — Close Study",
    category: "Product detail",
    poster: "video-posters/e-loader-detail.svg",
    src: "",
    duration: "00:20",
    description:
      "Macro details, material transitions and graphic reflections. A precise, tactile study of the vehicle's surfaces.",
  },
  {
    id: "manufacturing",
    index: "04",
    title: "Inside the Making",
    category: "Manufacturing atmosphere",
    poster: "video-posters/manufacturing-atmosphere.svg",
    src: "",
    duration: "00:35",
    description:
      "An atmospheric film about precision, process and the people behind the product. Facility footage requires Mechnido approval.",
  },
];

export const galleryItems = [
  {
    id: "front",
    title: "Cab and front, studied",
    category: "Exterior",
    src: "images/vehicle/gallery-front.webp",
    aspect: "tall",
    caption: "Genuine E-Loader visual from the MECHNIDO catalogue.",
  },
  {
    id: "headlight",
    title: "Light and detail",
    category: "Detail",
    src: "images/vehicle/detail-headlight.webp",
    aspect: "wide",
    caption: "Front lamp and indicator detail, from the MECHNIDO catalogue.",
  },
  {
    id: "cargo",
    title: "Cargo bed, close",
    category: "Utility",
    src: "images/vehicle/cargo-4x5.webp",
    aspect: "wide",
    caption: "Load-area detail, from the MECHNIDO catalogue.",
  },
  {
    id: "rear",
    title: "Rear utility, studied",
    category: "Exterior",
    src: "images/vehicle/gallery-rear.webp",
    aspect: "tall",
    caption: "Genuine E-Loader visual from the MECHNIDO catalogue.",
  },
];

export const videoPrompts = [
  {
    id: "reveal",
    title: "E-Loader — First Light",
    prompt:
      "Cinematic automotive commercial, 16:9, 30 seconds. A dark architectural studio with a polished concrete floor. A MECHNIDO E-Loader electric cargo three-wheeler sits in silhouette. A single long strip light travels across the bodywork, revealing teal paint and a yellow accent line. Slow dolly-in from a low front three-quarter angle. Volumetric haze, subtle lens flare, controlled specular highlights. The camera settles as the headlight signature powers on. Premium, restrained, no text, no logos. Use approved MECHNIDO vehicle references for shape and proportion.",
    refs: "Requires approved E-Loader photography or CAD reference.",
  },
  {
    id: "drive",
    title: "E-Loader — City Current",
    prompt:
      "Cinematic automotive film, 16:9, 45 seconds. Early morning in Coimbatore, India. A MECHNIDO E-Loader moves quietly through a clean industrial district, past workshops and tree-lined streets. Low tracking shots, 35mm anamorphic feel, natural warm dawn light with cool shadows. The vehicle moves smoothly and confidently. Focus on the relationship between the working vehicle and the city. No invented technical features. Use approved MECHNIDO references for vehicle appearance.",
    refs: "Requires approved E-Loader photography or CAD reference and location guidance.",
  },
  {
    id: "detail",
    title: "E-Loader — Close Study",
    prompt:
      "Premium product detail film, 16:9, 20 seconds. Macro cinematography of a MECHNIDO E-Loader: paint texture, cargo-bed surface, wheel geometry, light signature, subtle yellow accent. Slow slider moves and shallow depth of field. Dark studio, precise rim lighting, soft specular reflections. Tactile and quiet. No text, no logos. Do not invent features not visible in approved references.",
    refs: "Requires approved E-Loader close-up references.",
  },
  {
    id: "manufacturing",
    title: "Inside the Making",
    prompt:
      "Cinematic industrial atmosphere film, 16:9, 35 seconds. A precise, modern manufacturing environment with CNC machines, measuring tools, assembly benches and engineers at work. Warm practical lighting against cool daylight. Slow dolly moves, shallow focus, real textures. This is a mood film and must not be presented as MECHNIDO's actual facility unless real footage is supplied. No invented company signage or awards.",
    refs: "Requires Mechnido facility footage and approval for authentic use.",
  },
  {
    id: "company",
    title: "MECHNIDO — Made to Move",
    prompt:
      "Brand film, 16:9, 60 seconds. A calm, confident portrait of an Indian engineering company in Coimbatore. Start with abstract details of design and fabrication, move to engineers collaborating, then to a MECHNIDO E-Loader in a clean architectural setting. Natural light, patient camera movement, restrained colour grade. Emphasise craft, utility and a sustainable future. Use only verified company information and approved vehicle references. No fabricated awards, facilities or claims.",
    refs: "Requires verified company footage, team approval and vehicle references.",
  },
];

export const contactSubjects = {
  contact: "Website enquiry — MECHNIDO",
  booking: "E-Loader interest — MECHNIDO",
};
