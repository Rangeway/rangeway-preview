import { LINKS } from "../config";

export const navigation = [
  { label: "Network", href: "/network" },
  { label: "Our story", href: "/our-story" },
  { label: "Partners", href: "/partners" },
  { label: "Company", href: "/team" },
  { label: "Field Notes", href: LINKS.fieldNotes, external: true },
  { label: "Contact", href: "/contact" },
];

export const formats = [
  {
    slug: "waystation",
    name: "Waystation",
    line: "Streamlined comfort",
    short:
      "Automated and unstaffed. Ultra-fast charging, a climate-controlled driver's lounge, clean restrooms, and good Wi-Fi.",
    href: "/network/waystation",
    image: "waystation",
    alt: "Concept rendering of a Waystation with a lounge and covered charging beside the coast",
    board: {
      charging: "Ultra-fast",
      inside: "Climate-controlled driver's lounge",
      food: "Local coffee, snacks, and provisions",
      people: "Automated and unstaffed",
      overnight: "Day stops",
    },
  },
  {
    slug: "basecamp",
    name: "Basecamp",
    line: "The full-service destination",
    short:
      "Our flagship on busy corridors. A staffed driver's lounge, a staffed cafe, and Trailkeepers who look after you.",
    href: "/network/basecamp",
    image: "basecamp",
    alt: "Concept rendering of a Basecamp with a staffed lounge, cafe, and charging canopy",
    board: {
      charging: "Ultra-fast, at flagship scale",
      inside: "Staffed driver's lounge",
      food: "A staffed cafe",
      people: "Trailkeepers on site",
      overnight: "Day stops",
    },
  },
  {
    slug: "summit",
    name: "Summit",
    line: "Where the road meets rest",
    short:
      "Stay the night. Modular Lookouts, a central clubhouse, and charging that runs fully off-grid on solar.",
    href: "/network/summit",
    image: "summit",
    alt: "A Summit clubhouse and charging canopy beneath desert mountains",
    board: {
      charging: "Fully off-grid solar",
      inside: "A central clubhouse",
      food: "A clubhouse kitchen and a long table",
      people: "Trailkeepers on site",
      overnight: "Stay in a modular Lookout",
    },
  },
] as const;

export const boardRows = [
  { key: "charging", label: "Charging" },
  { key: "inside", label: "Inside" },
  { key: "food", label: "Food and drink" },
  { key: "people", label: "People" },
  { key: "overnight", label: "Overnight" },
] as const;

export const leaders = [
  {
    first: "Zak",
    last: "Winnick",
    role: "Founder and CEO",
    shortRole: "Founder and CEO",
    photo: "zak-winnick",
    bio: "Zak has spent his career operating luxury resorts, wellness retreats, and flagship urban hotels. He is also a longtime EV driver, community organizer, and podcast host, with firsthand insight into what charging actually feels like on a long trip.",
    linkedin: "https://www.linkedin.com/in/zakwinnick",
  },
  {
    first: "Luke",
    last: "Schüette",
    role: "Director of Design and Construction",
    shortRole: "Design and Construction",
    photo: "luke-schuette",
    bio: "Luke leads design and construction for the Rangeway network. A structural systems innovator, Luke chairs ASTM's task group on Structural Engineered Bamboo and holds patents in solar charging structures. His solar canopies and lounge structures define the look of every Rangeway destination.",
    linkedin: "https://www.linkedin.com/in/luke-d-sch%C3%BCette/",
  },
  {
    first: "James",
    last: "Regan",
    role: "Finance and Strategy",
    shortRole: "Finance and Strategy",
    photo: "james-regan",
    bio: "James has built his career in corporate development and business analytics, and serves as Managing Partner at CapitalWorks. He specializes in infrastructure project financing and capital strategy for the buildout of the Rangeway network.",
    linkedin: "https://www.linkedin.com/in/james-regan-913915a/",
  },
  {
    first: "Stephanie",
    last: "McGreevy",
    role: "Policy and Public Capital",
    shortRole: "Policy and Public Capital",
    photo: "stephanie-mcgreevy",
    bio: "Stephanie's career has been in zero-emission vehicle infrastructure, and she is the founder of Open Energy Alliance. She specializes in LCFS optimization and grant funding strategies, including NEVI and state-level incentive programs.",
    linkedin: "https://www.linkedin.com/in/smcgreevy/",
  },
];

// Contact profiles carried over from the live site's team page.
export const teamContacts = [
  { first: "Riley", last: "Anderson", role: "Chief of Staff to the CEO", photo: "riley-anderson", email: "riley@rangeway.co" },
  { first: "Oliver", last: "Davies", role: "Creative Director", photo: "oliver-davies", email: "oliver@rangeway.co" },
  { first: "Owen", last: "Greene", role: "Community Manager", photo: "owen-greene", email: "owen@rangeway.co" },
  { first: "Grant", last: "Benson", role: "Funding Research Manager", photo: "grant-benson", email: "grant@rangeway.co" },
  { first: "Phoebe", last: "Taylor", role: "Office Manager", photo: "phoebe-taylor", email: "phoebe@rangeway.co" },
];

export type PartnerCategory =
  | "Energy and infrastructure"
  | "Software and experience"
  | "Hospitality and construction";

export const partners: {
  name: string;
  category: PartnerCategory;
  role: string;
  description: string;
  href: string;
  logo: string;
  size?: "tall" | "mark";
}[] = [
  {
    name: "Ekoenergetyka",
    category: "Energy and infrastructure",
    role: "Ultra-fast charging hardware",
    description: "Ekoenergetyka supplies high-power charging systems designed for demanding public charging environments.",
    href: "https://ekoenergetyka.com/america/",
    logo: "/images/partners/ekoenergetyka-black.png",
    size: "tall",
  },
  {
    name: "HyWatts",
    category: "Energy and infrastructure",
    role: "Distributed energy systems",
    description: "HyWatts develops modular energy systems that can support charging where conventional grid capacity is constrained.",
    href: "https://hywatts.com/",
    logo: "/images/partners/hywatts-black.png",
  },
  {
    name: "Kitu Systems",
    category: "Software and experience",
    role: "Charge management and grid integration",
    description: "Kitu Systems provides open-standards software for charging operations, payments, energy monitoring, and managed charging.",
    href: "https://www.kitu.io/",
    logo: "/images/partners/kitu.svg",
    size: "tall",
  },
  {
    name: "LoüTeq",
    category: "Hospitality and construction",
    role: "Structural and building systems",
    description: "LoüTeq brings structural-engineered bamboo systems to Rangeway's canopies, lounges, and supporting buildings.",
    href: "https://louteq.com/",
    logo: "/images/partners/louteq-black.png",
  },
  {
    name: "Motive",
    category: "Energy and infrastructure",
    role: "Infrastructure delivery",
    description: "Motive supports energy and infrastructure delivery across charging, storage, and related site systems.",
    href: "https://motiveone.com/",
    logo: "/images/partners/motive.svg",
  },
  {
    name: "Nerava",
    category: "Software and experience",
    role: "EV loyalty and experience infrastructure",
    description: "Nerava connects verified charging behavior to loyalty, commerce, and partner experiences.",
    href: "https://nerava.network/",
    logo: "/images/partners/nerava.svg",
    size: "mark",
  },
  {
    name: "Pebble",
    category: "Hospitality and construction",
    role: "Mobile hospitality spaces",
    description: "Pebble creates flexible mobile spaces that can extend comfort and hospitality at early Rangeway sites.",
    href: "https://pebblelife.com/",
    logo: "/images/partners/pebble-black.png",
    size: "tall",
  },
  {
    name: "Rivian",
    category: "Hospitality and construction",
    role: "Electric mobility",
    description: "Rivian designs electric vehicles and supporting products around capable, thoughtfully designed electric travel.",
    href: "https://rivian.com/",
    logo: "/images/partners/rivian-black.png",
    size: "tall",
  },
];
