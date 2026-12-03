export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  techTags: string[];
  liveUrl: string;
  sourceUrl: string;
  previewImage: string;
}

export interface SocialLink {
  label: 'GitHub' | 'LinkedIn' | 'X';
  href: string;
}

export const PROFILE = {
  fullName: 'Anikpeh Jubilee',
  shortName: 'Jubilee',
  role: 'Software Developer',
  email: 'anikpehjubilee181@gmail.com',
  location: 'Lagos, Nigeria',
  portraitUrl: '/assets/aistudio/download_d6425ad3.jpg',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {label: 'GitHub', href: 'https://github.com/Jubilee-001'},
  {label: 'LinkedIn', href: 'https://www.linkedin.com/in/anikpeh-jubilee'},
  {label: 'X', href: 'https://x.com/jubilee016'},
];

export const ABOUT_HIGHLIGHTS = [
  {
    value: '2025',
    label: 'Started Software Engineering',
  },
  {
    value: 'Learn2Earn',
    label: 'Fellowship Member',
  },
  {
    value: 'Core Focus',
    label: 'Frontend, Backend & AI',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'reverse-it',
    number: '01',
    title: 'Reverse It',
    description:
      "A web app that helps Nigerian bank customers recover money from failed transactions. Users upload a receipt image or SMS, and the app extracts the transaction details using regex first, with an LLM (Qwen, served through the Groq API) as a fallback. It detects the bank, asks the user what went wrong (failed transaction, debited twice, network issue, and more), and generates a complaint letter from the extracted details. One click opens the user's email to send it to the bank, and if the bank misses its deadline, the issue is escalated to the CBN.",
    techTags: ['React', 'Python', 'FastAPI', 'Groq API', 'Qwen LLM', 'Regex'],
    liveUrl: 'https://reverseit-iota.vercel.app/',
    sourceUrl: 'https://github.com/Jubilee-001/New-reversit',
    previewImage: '/assets/aistudio/Screenshot_2026-12-03_125550_76d8218b.png',
  },
  {
    id: 'swift-move-service',
    number: '02',
    title: 'Swift Move Service',
    description:
      "A website for a moving company where customers onboard and book pack-out services. It includes an estimate calculator based on the size of the load (number of bedrooms) and the customer's postal code, plus an inquiry option that sends enquiries to the company's email or WhatsApp.",
    techTags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://swift-move-service.vercel.app/',
    sourceUrl: 'https://github.com/Jubilee-001/swift-move',
    previewImage: '/assets/aistudio/image_d04d14ef.png',
  },
  {
    id: 'advice-generator-app',
    number: '03',
    title: 'Advice Generator App',
    description:
      'A frontend app that fetches a random piece of advice from a public API and displays it each time the user clicks a button.',
    techTags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://jubilee-001.github.io/Advice-Generator-app/',
    sourceUrl: 'https://github.com/Jubilee-001/Advice-Generator-app',
    previewImage: '/assets/aistudio/image_aa98060c.png',
  },
];
