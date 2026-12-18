export interface CareerEntry {
  title: string;
  organization: string;
  logo?: string;
  dateRange: string;
  project?: string;
  description?: string[];
  bullets?: string[];
  bulletPrefix?: string;
}

export const experienceEntries: CareerEntry[] = [
  {
    title: "Data Scientist",
    organization: "WPP",
    logo: "logos/wpp.svg",
    dateRange: "June 2023 - Present",
    bullets: [
      "Conceived, architected, and led development of WPP's taxonomy mapping platform, a semantic knowledge system that uses embedding similarity and weighted graph algorithms to generate 513,000+ mappings across 719 audience segments, 90 markets, and 9 ad-tech platforms including Meta, Google, Amazon, TikTok, and LinkedIn.",
      "Productionized the taxonomy mapping system as a Python package with configurable embedding model weighting, automated KPI generation, and modular evaluation pipelines. The package powers the Audience Translator web application for 10K+ users across 90 markets.",
      "Own the end-to-end technical roadmap with product and engineering stakeholders, prioritising model accuracy, pipeline automation, and feature development.",
      "Architected a LangGraph-based multi-agent system for automated ad-tech platform research, generating validated technical reports with API specifications, audience taxonomies, and reach estimates.",
      "Developed MCP server infrastructure to expose the taxonomy mapping system's capabilities to AI agents, enabling programmatic access across the organization.",
      "Built a config-driven Spark SQL pipeline running ~125 data-quality queries across 10 data partners (up to 1B+ records each), automating a monthly report on overlap, match rates, net-new volume, and data loss.",
      "Led a geo-targeting data quality investigation across 590K+ device IDs in Snowflake that improved device and email matching accuracy by 12%, and designed a QA framework for partner data validation and onboarding.",
      "Designed and implemented an evaluation framework using text corruption tests and ground-truth validation, establishing a 70% precision baseline that guided later model improvements.",
      "Integrated fine-tuned BERT-based models and developed a proprietary weighted similarity algorithm, improving mapping accuracy from 70% to 86% through experiments across 7+ model configurations.",
      "Designed an LLM supervision layer using GPT-4/4o that checks mappings before human review, reducing manual validation effort by 60% and cutting review time from days to hours.",
      "Architected LLM-powered features (GPT-4, Gemini 1.5 Pro) for taxonomy enrichment and lightweight RAG, increasing taxonomy utilisation in mappings by 16% without relying on external databases.",
      "Designed and integrated automated mapping pipelines in Airflow, cutting turnaround by 60% (from weeks to under one week) and saving about 60 hours of manual effort per mapping cycle.",
      "Evaluated Habu clean room technology for secure cross-organizational data collaboration, providing strategic technical recommendations from a data science perspective.",
    ],
  },
  {
    title: "AI/LLM Quality Evaluator",
    organization: "Mercor Intelligence",
    logo: "logos/mercor.svg",
    dateRange: "August 2026 - September 2026",
    bullets: [
      "Independent contractor evaluating AI model outputs for top AI labs, providing Data Science expertise to improve models through structured human feedback.",
      "Evaluated and scored LLM-generated outputs (documents, presentations and spreadsheets) across dimensions including factual accuracy, visual fidelity, editability, and adherence to style guidelines.",
      "Developed and applied rubrics to assess model response quality, catching hallucinations, formatting errors, and output degradation.",
      "Provided structured feedback to guide model fine-tuning and prompt improvements.",
      "Reviewed multi-modal outputs (text, layout, embedded visuals) against source material for accuracy and production readiness.",
    ],
  },
  {
    title: "Junior Data Scientist",
    organization: "Choreograph / WPP",
    logo: "logos/wpp.svg",
    dateRange: "March 2022 - June 2023",
    bullets: [
      "Won WPP Data Challenge #5; participated in Data Challenge #4.",
      "Core contributor to the Audience Knowledge Graph (AKG) project: designed and implemented taxonomy mapping algorithms, data normalization pipelines, and entity relationship modelling to support downstream analytics and activation; built Looker Studio dashboards for pipeline monitoring.",
      "Developed the initial semantic similarity algorithms using pre-trained BERT models from Hugging Face, establishing the technical foundations for the production mapping system.",
      "Designed and applied entity resolution techniques to map and deduplicate entities across datasets, optimizing algorithms for performance and scalability.",
    ],
  },
  {
    title: "WPP NextGen Leader",
    organization: "WPP",
    logo: "logos/wpp.svg",
    dateRange: "June 2022 - August 2022",
    description: [
      "10-week internship providing cross-agency exposure to WPP's creative, media, and campaign operations across the group.",
    ],
  },
  {
    title: "Data Intern",
    organization: "Choreograph / WPP",
    logo: "logos/wpp.svg",
    dateRange: "November 2021 - March 2022",
    bullets: [
      "Identified a critical gap in the team's data fusion workflow and independently proposed an NLP-based solution for automated feature matching between datasets.",
      "Designed and prototyped the initial taxonomy mapper — the foundational project that evolved into WPP's production taxonomy mapping platform.",
      "Deployed compute-intensive model training and evaluation workloads on Kubeflow for scalable processing.",
    ],
  },
  {
    title: "Internship Program",
    organization: "Pagoda Projects",
    logo: "logos/pagoda.svg",
    dateRange: "February 2021 - March 2021",
    bulletPrefix: "Main skills focus on:",
    bullets: [
      "Digital Competency",
      "Employability Skills",
      "Intercultural Fluency",
      "Workplace Basics for Graduates",
    ],
  },
  {
    title: "Junior Data Analyst & Second Line Technical Support",
    organization: "TalkPool AG",
    logo: "logos/talkpool.svg",
    dateRange: "June 2019 - September 2019",
    description: [
      "Served as an intern for a remote monitoring system in Haiti in the field of Data Science and second line technical support. Main duties included monitoring and analyzing data of communication towers fetched from cloud system.",
    ],
  },
  {
    title: "Community Volunteer",
    organization: "Rizq",
    logo: "logos/rizq.svg",
    dateRange: "May 2019",
    description: [
      "Being a people-powered movement united to end hunger, our success truly depends on the commitment of our volunteers. For this reason, I served as a volunteer for a total of 15 hours.",
    ],
  },
  {
    title: "Community Volunteer",
    organization: "Sultan Qaboos University",
    logo: "logos/squ.svg",
    dateRange: "September 2017",
    description: [
      "Attended a clinical attachment program at the Emergency Medicine department of Sultan Qaboos University Hospital.",
    ],
  },
];

export const educationEntries: CareerEntry[] = [
  {
    title: "Master's in Applied Data Science",
    organization: "University of Lancashire",
    logo: "logos/ulan.svg",
    dateRange: "September 2020 - September 2021",
    description: [
      "Thesis on Performance of Optical Flow using Spiking Neural Networks. Major courses were Artificial Intelligence & Machine Learning, Internet of Things and Big Data Technologies.",
      "Besides learning numerous data technologies and doing related projects, I learned Linux OS for configuring ESP32 for IoT applications.",
    ],
  },
  {
    title: "Bachelor's in Electrical Engineering",
    organization: "National University of Sciences and Technology",
    logo: "logos/nust.svg",
    dateRange: "October 2016 - May 2020",
    description: [
      "Participated in National Engineering Robotic Competition (NERC) for two consecutive years, in the line following category. For the most part I worked on the H-Bridge for the motors of the robot. Besides that, joined membership for horse riding club which I continued for most of my sophomore year. Joined Photography club in my freshman year and worked as an associate photographer in the EME Olympiad 2016 event.",
      "Graduated with major elective courses: Artificial Intelligence, Computer Vision, Digital System Designs and Electric Drives. The project Micro-Inverter with Lithium Ion battery was completed as a final year project.",
    ],
  },
  {
    title: "Advanced Levels",
    organization: "Pakistan School Muscat",
    logo: "logos/psm.svg",
    dateRange: "May 2014 - May 2016",
  },
  {
    title: "Ordinary Levels",
    organization: "Pakistan School Muscat",
    logo: "logos/psm.svg",
    dateRange: "May 2012 - May 2014",
  },
  {
    title: "Primary Education",
    organization: "Pakistan School Muscat",
    logo: "logos/psm.svg",
    dateRange: "",
  },
];
