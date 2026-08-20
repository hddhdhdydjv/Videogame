export type Project = {
  index: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  services: string[];
  image: string;
};

const img = (seed: string, w = 1400, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}?grayscale`;

export const projects: Project[] = [
  {
    index: "01",
    slug: "norte-studio",
    title: "Norte Studio",
    category: "Identidad de marca",
    year: "2025",
    services: ["Branding", "Sistema tipográfico", "Packaging"],
    image: img("pia-norte-studio"),
  },
  {
    index: "02",
    slug: "cauce-app",
    title: "Cauce",
    category: "Producto digital",
    year: "2024",
    services: ["UI/UX", "Design system"],
    image: img("pia-cauce-app"),
  },
  {
    index: "03",
    slug: "marea-editorial",
    title: "Marea Editorial",
    category: "Diseño editorial",
    year: "2024",
    services: ["Dirección de arte", "Maquetación"],
    image: img("pia-marea-editorial"),
  },
  {
    index: "04",
    slug: "helio-arquitectos",
    title: "Helio Arquitectos",
    category: "Identidad de marca",
    year: "2023",
    services: ["Branding", "Sitio web"],
    image: img("pia-helio-arquitectos"),
  },
  {
    index: "05",
    slug: "banco-lira",
    title: "Banco Lira",
    category: "Producto digital",
    year: "2023",
    services: ["UI/UX", "Prototipado"],
    image: img("pia-banco-lira"),
  },
  {
    index: "06",
    slug: "papel-revista",
    title: "Papel Revista",
    category: "Diseño editorial",
    year: "2022",
    services: ["Dirección de arte", "Tipografía"],
    image: img("pia-papel-revista"),
  },
];

export const capabilities = [
  {
    index: "01",
    title: "Identidad de marca",
    description:
      "Sistemas visuales completos: logotipo, tipografía, color y voz — construidos para sostenerse en el tiempo.",
  },
  {
    index: "02",
    title: "Diseño UI / UX",
    description:
      "Interfaces claras y sistemas de diseño escalables para producto digital, de la investigación al detalle final.",
  },
  {
    index: "03",
    title: "Dirección de arte",
    description:
      "Dirección visual para campañas, editorial e impreso, con foco en tipografía y composición.",
  },
  {
    index: "04",
    title: "Diseño editorial",
    description:
      "Maquetación y sistemas de grilla para revistas, libros y piezas impresas de largo formato.",
  },
];

export const stats = [
  { value: "8+", label: "Años de experiencia" },
  { value: "42", label: "Proyectos entregados" },
  { value: "19", label: "Clientes" },
  { value: "6", label: "Premios / menciones" },
];
