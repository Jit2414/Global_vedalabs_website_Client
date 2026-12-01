export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; tag?: string }[];
}

export interface VerticalItem {
  id: string;
  number: string;
  label: string;
  titleLines: [string, string];
  description: string;
  services: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  pricePlaceholder: string;
  image: string;
  specs: string[];
  customizable: boolean;
}

export interface TrainingProgram {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  topics: string[];
  durationPlaceholder: string;
  feePlaceholder: string;
  batchPlaceholder: string;
  certificate: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  {
    label: "3D Design & Printing",
    href: "#vertical-3d",
    children: [
      { label: "3D Modelling & Design", href: "#vertical-3d", tag: "CAD" },
      { label: "Custom 3D Printing", href: "#vertical-3d", tag: "FDM / SLA" },
      { label: "Product Prototyping", href: "#vertical-3d", tag: "R&D" },
      { label: "Engineering Models", href: "#vertical-3d", tag: "Precision" },
    ],
  },
  { label: "Drone Technology", href: "#vertical-drone" },
  { label: "AI & Smart Agriculture", href: "#vertical-ai-agri" },
  { label: "Products", href: "#products" },
  { label: "Education & Training", href: "#education" },
  { label: "Franchise", href: "#franchise" },
  { label: "Contact Us", href: "#contact" },
];

export const VERTICALS: VerticalItem[] = [
  {
    id: "vertical-3d",
    number: "01",
    label: "VERTICAL 01 — DIGITAL FABRICATION",
    titleLines: ["DESIGN IT.", "MAKE IT REAL."],
    description:
      "Transform digital ideas into physical objects through 3D modelling, prototyping, product design, and advanced 3D printing.",
    services: [
      "3D Modelling & Design",
      "Custom 3D Printing",
      "Product Prototyping",
      "Functional Parts",
      "Customized Products",
      "3D Printed Gifts",
      "Engineering Models",
      "Product Development",
    ],
    ctaLabel: "Explore 3D Services",
    ctaHref: "#contact",
    image: "/images/vertical-3d.png",
    imageAlt: "Precision 3D printer fabricating a gold geometric lattice prototype",
    specs: [
      { label: "TOLERANCE", value: "±0.1 mm" },
      { label: "WORKFLOW", value: "CAD → PRINT" },
      { label: "OUTPUT", value: "PROTOTYPE & END-USE" },
    ],
  },
  {
    id: "vertical-drone",
    number: "02",
    label: "VERTICAL 02 — AERIAL SYSTEMS",
    titleLines: ["THINK ABOVE.", "FLY BEYOND."],
    description:
      "Explore the world of drones through practical learning, technology, aerial innovation, and hands-on experience.",
    services: [
      "Drone Technology Training",
      "Drone Fundamentals",
      "Drone Assembly & Components",
      "Drone Operation Training",
      "Practical Workshops",
      "Drone Applications",
      "Aerial Technology",
    ],
    ctaLabel: "Explore Drone Technology",
    ctaHref: "#contact",
    image: "/images/vertical-drone.png",
    imageAlt: "High-performance autonomous black and gold quadcopter drone",
    specs: [
      { label: "SYSTEMS", value: "UAV & TELEMETRY" },
      { label: "TRAINING", value: "ASSEMBLY TO FLIGHT" },
      { label: "FOCUS", value: "FIELD OPERATIONS" },
    ],
  },
  {
    id: "vertical-ai-agri",
    number: "03",
    label: "VERTICAL 03 — INTELLIGENT SYSTEMS",
    titleLines: ["INTELLIGENCE", "MEETS AGRICULTURE."],
    description:
      "Discover how artificial intelligence, automation, sensors, and smart technologies can transform agriculture and solve real-world problems.",
    services: [
      "Artificial Intelligence Training",
      "Machine Learning",
      "AI Projects",
      "Smart Agriculture",
      "Agricultural Automation",
      "IoT-Based Agriculture",
      "Crop Monitoring",
      "Technology-Based Farming Solutions",
    ],
    ctaLabel: "Explore AI & Smart Agriculture",
    ctaHref: "#smart-agriculture",
    image: "/images/vertical-ai-agri.png",
    imageAlt: "Smart agriculture field with autonomous drone scanning and gold IoT sensors",
    specs: [
      { label: "INTELLIGENCE", value: "ML & VISION" },
      { label: "FIELD TECH", value: "IOT SENSORS" },
      { label: "IMPACT", value: "PRECISION FARMING" },
    ],
  },
];

export const PRODUCT_CATEGORIES = [
  "All",
  "3D Printed Decorative Items",
  "Desk Accessories",
  "Customized Products",
  "Educational Models",
  "Engineering Components",
  "Prototypes",
  "Personalized Gifts",
  "Smart Technology Products",
] as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: "voronoi-luminaire",
    sku: "GVL-3DP-001",
    name: "Voronoi Geometric Luminaire",
    category: "3D Printed Decorative Items",
    description:
      "Precision-printed architectural desk luminaire with intricate algorithmic lattice geometry and matte black finish.",
    pricePlaceholder: "Price on Request / TBD",
    image: "/images/vertical-3d.png",
    specs: ["High-detail additive print", "Matte black & gold finish", "Modular LED core ready"],
    customizable: true,
  },
  {
    id: "modular-desk-dock",
    sku: "GVL-DSK-002",
    name: "HexGrid Modular Desk Organizer",
    category: "Desk Accessories",
    description:
      "Interlocking precision-engineered desktop dock for tools, microcontrollers, cables, and studio essentials.",
    pricePlaceholder: "Price on Request / TBD",
    image: "/images/about-lab.png",
    specs: ["Interlocking hex bays", "Reinforced PLA+/PETG", "Custom branding slot"],
    customizable: true,
  },
  {
    id: "custom-enclosure",
    sku: "GVL-CST-003",
    name: "Bespoke Hardware Enclosure",
    category: "Customized Products",
    description:
      "Tailor-made 3D-printed housings and branded enclosures engineered to your exact PCB and mechanical dimensions.",
    pricePlaceholder: "Custom Quote",
    image: "/images/hero-lab.png",
    specs: ["CAD-to-part fabrication", "Snap-fit & brass inserts", "Batch or single unit"],
    customizable: true,
  },
  {
    id: "planetary-gear-kit",
    sku: "GVL-EDU-004",
    name: "Planetary Gear & Kinematics Model",
    category: "Educational Models",
    description:
      "Hands-on mechanical engineering demonstration kit illustrating torque, gear ratios, and motion transmission.",
    pricePlaceholder: "Price on Request / TBD",
    image: "/images/vertical-3d.png",
    specs: ["Working gear train", "Classroom & lab ready", "Assembly guide included"],
    customizable: false,
  },
  {
    id: "carbon-uav-mount",
    sku: "GVL-ENG-005",
    name: "UAV Carbon-Composite Gimbal Bracket",
    category: "Engineering Components",
    description:
      "Lightweight, high-rigidity structural bracket designed for drone payloads, sensor rigs, and robotics frames.",
    pricePlaceholder: "Price on Request / TBD",
    image: "/images/vertical-drone.png",
    specs: ["Carbon-reinforced polymer", "Vibration-damped geometry", "±0.1 mm fitment"],
    customizable: true,
  },
  {
    id: "rapid-functional-proto",
    sku: "GVL-PRT-006",
    name: "Rapid Functional Prototype Run",
    category: "Prototypes",
    description:
      "Iterative engineering prototypes built for fit-testing, investor demos, and pre-production validation.",
    pricePlaceholder: "Custom Quote",
    image: "/images/about-lab.png",
    specs: ["Fast turnaround", "Multi-material options", "Design review support"],
    customizable: true,
  },
  {
    id: "custom-lithophane-trophy",
    sku: "GVL-GFT-007",
    name: "Signature Geometric Award & Gift",
    category: "Personalized Gifts",
    description:
      "Custom-sculpted 3D printed keepsakes, architectural busts, and engraved commemorative trophies.",
    pricePlaceholder: "Price on Request / TBD",
    image: "/images/hero-lab.png",
    specs: ["Custom name & emblem", "Metallic gold accents", "Gift-ready presentation"],
    customizable: true,
  },
  {
    id: "agri-soil-node",
    sku: "GVL-SMT-008",
    name: "AgriSense IoT Field Node",
    category: "Smart Technology Products",
    description:
      "Weather-sealed smart agriculture sensor housing and telemetry unit for real-time soil moisture and microclimate tracking.",
    pricePlaceholder: "Price on Request / TBD",
    image: "/images/vertical-ai-agri.png",
    specs: ["3D-printed rugged shell", "IoT sensor integration", "Field-ready telemetry"],
    customizable: true,
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "3d-training",
    code: "TRN-01",
    title: "3D Design & Printing Training",
    subtitle: "From CAD fundamentals to physical fabrication",
    topics: [
      "3D Design Fundamentals",
      "CAD Modelling",
      "3D Printing Fundamentals",
      "Practical Projects",
      "Product Design",
    ],
    durationPlaceholder: "Duration: Upcoming Batch Schedule",
    feePlaceholder: "Fee: Contact for Program Details",
    batchPlaceholder: "Mode: Hands-On Lab & Workshops",
    certificate: "Completion Certificate Ready",
  },
  {
    id: "drone-training",
    code: "TRN-02",
    title: "Drone Training",
    subtitle: "Hardware architecture, assembly, and aerial operation",
    topics: [
      "Drone Fundamentals",
      "Components & Technology",
      "Drone Assembly",
      "Practical Operation",
      "Applications of Drones",
    ],
    durationPlaceholder: "Duration: Upcoming Batch Schedule",
    feePlaceholder: "Fee: Contact for Program Details",
    batchPlaceholder: "Mode: Practical Field & Lab",
    certificate: "Completion Certificate Ready",
  },
  {
    id: "ai-training",
    code: "TRN-03",
    title: "Artificial Intelligence Training",
    subtitle: "Applied intelligence, Python, and real-world ML projects",
    topics: [
      "AI Fundamentals",
      "Python for AI",
      "Machine Learning",
      "AI Projects",
      "AI Applications",
    ],
    durationPlaceholder: "Duration: Upcoming Batch Schedule",
    feePlaceholder: "Fee: Contact for Program Details",
    batchPlaceholder: "Mode: Project-Based Learning",
    certificate: "Completion Certificate Ready",
  },
];

export const SMART_AG_USE_CASES = [
  {
    code: "AG-01",
    title: "Crop Health Monitoring",
    detail: "Continuous visual and multispectral tracking to evaluate canopy vigor across fields.",
  },
  {
    code: "AG-02",
    title: "AI-Based Disease Detection",
    detail: "Computer vision models trained to spot early plant stress and leaf anomalies.",
  },
  {
    code: "AG-03",
    title: "Drone-Based Field Monitoring",
    detail: "Autonomous aerial sweeps covering wide acreage with high-resolution mapping.",
  },
  {
    code: "AG-04",
    title: "Smart Irrigation",
    detail: "Automated water delivery triggered by real-time moisture thresholds and crop need.",
  },
  {
    code: "AG-05",
    title: "Soil Monitoring",
    detail: "IoT sensor nodes measuring moisture, temperature, and nutrient indicators.",
  },
  {
    code: "AG-06",
    title: "Precision Agriculture",
    detail: "Targeted input application reducing waste and improving resource efficiency.",
  },
  {
    code: "AG-07",
    title: "Agricultural Automation",
    detail: "Connected hardware and software workflows streamlining routine farm operations.",
  },
];

export const WHY_PILLARS = [
  {
    code: "01",
    title: "Practical Innovation",
    description: "We focus on technology that can be applied to real-world problems.",
  },
  {
    code: "02",
    title: "Hands-On Learning",
    description: "Learn by building, experimenting, designing, and implementing.",
  },
  {
    code: "03",
    title: "Future-Focused Technologies",
    description: "Explore emerging technologies shaping the future.",
  },
  {
    code: "04",
    title: "Accessible Technology",
    description:
      "Make technology and practical learning accessible to students, communities, creators, and businesses.",
  },
  {
    code: "05",
    title: "Integrated Approach",
    description: "Combine design, manufacturing, software, intelligence, and technology.",
  },
];

export const INNOVATION_PROCESS = [
  {
    step: "01",
    title: "IDEATE",
    description: "Understand the problem and develop ideas.",
  },
  {
    step: "02",
    title: "DESIGN",
    description: "Convert ideas into digital concepts and designs.",
  },
  {
    step: "03",
    title: "BUILD",
    description: "Create prototypes, products, and technology solutions.",
  },
  {
    step: "04",
    title: "TEST",
    description: "Evaluate, improve, and refine.",
  },
  {
    step: "05",
    title: "INNOVATE",
    description: "Turn the final solution into something useful.",
  },
];

export const FRANCHISE_OPPORTUNITIES = [
  {
    code: "PRT-01",
    title: "3D Printing Business",
    description:
      "Establish a local digital fabrication and custom 3D manufacturing studio serving creators, engineers, and businesses.",
  },
  {
    code: "PRT-02",
    title: "Technology Learning Centres",
    description:
      "Launch a dedicated hub for practical technology education across 3D design, drones, and artificial intelligence.",
  },
  {
    code: "PRT-03",
    title: "Training Centres",
    description:
      "Deliver structured workshops, bootcamps, and hands-on technical certification programs for students and professionals.",
  },
  {
    code: "PRT-04",
    title: "Innovation Labs",
    description:
      "Build institutional or community prototyping labs equipped for experimentation, robotics, and product development.",
  },
  {
    code: "PRT-05",
    title: "Regional Partners",
    description:
      "Collaborate with GlobalVeda Labs to bring emerging technologies and smart agriculture solutions to your region.",
  },
];

export const CONTACT_INTEREST_OPTIONS = [
  "3D Design & Printing",
  "Custom Product",
  "Product Purchase",
  "Drone Technology",
  "Drone Training",
  "AI Training",
  "Smart Agriculture",
  "Franchise / Partnership",
  "Other",
] as const;
