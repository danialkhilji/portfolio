export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export const intro = {
  name: "Muhammad Danial Khilji",
  title: "Data Scientist | AI Engineer",
  // One line shown under the title on the home page
  pitch:
    "I build semantic matching, retrieval and AI agent systems at WPP, and my own apps outside work.",
};

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/danialkhilji/",
    icon: "bi:linkedin",
  },
  {
    label: "GitHub",
    url: "https://github.com/danialkhilji",
    icon: "bi:github",
  },
  {
    label: "Medium",
    url: "https://medium.com/@khiljidanial",
    icon: "bi:medium",
  },
  {
    label: "ResearchGate",
    url: "https://www.researchgate.net/profile/Danial-Khilji",
    icon: "simple-icons:researchgate",
  },
  {
    label: "Email",
    url: "mailto:danialkhilji@yahoo.com",
    icon: "bi:envelope-fill",
  },
];
