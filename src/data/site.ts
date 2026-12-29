export const site = {
  name: "TML",
  fullName: "Trustworthy Machine Learning Lab",
  university: "Konkuk University",
  pi: "Sangwoo Hong",
  email: "swhong06@konkuk.ac.kr",
  location: "Department of Computer Science and Engineering, Konkuk University",
  office: "Engineering Building A, Room 1513",
  studentLab: "New Engineering Building, Room 1206",
  tagline: "Building reliable AI from computing foundations to the physical world.",
  description:
    "TML studies reliability across the AI stack, from computational foundations to foundation models and real-world AI systems.",
  googleScholar: "https://scholar.google.com/citations?user=zYn8YZ8AAAAJ&hl=ko&oi=sra/",
  linkedin: "https://www.linkedin.com/in/sangwoohong1995/",
  cv: "/assets/files/CV.pdf",
  oldGoogleSite: "https://sites.google.com/view/trustworthy-ml/home?authuser=0"
};

export const navItems = [
  { label: "Research", href: "/research/" },
  { label: "Publications", href: "/publications/" },
  { label: "People", href: "/people/" },
  { label: "Projects", href: "/projects/" },
  { label: "Resources", href: "/facilities/" },
  { label: "Join", href: "/join/" }
];

export const footerNavItems = [
  { label: "Home", href: "/" },
  ...navItems,
  { label: "About", href: "/about/" }
];
