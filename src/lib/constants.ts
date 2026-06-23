export const SEQUENCE_FRAME_TEMPLATE = "ezgif-frame";

export const SEQUENCES = {
  upper: {
    directory: "/Sequence1",
    frameCount: 91,
    eyebrow: "SDE @ Amadeus IT",
    title: "Full Stack Engineer",
    label: "Angular · React · TypeScript",
    proof: "Enterprise scale. Zero wasted commits."
  },
  lower: {
    directory: "/Sequence2",
    frameCount: 120,
    eyebrow: "Founder & Builder",
    title: "AI-Powered Products",
    label: "React · FastAPI · GenAI · AWS",
    proof: "Production. Shipped. Maintained."
  },
  reserveA: {
    directory: "/Sequence3",
    frameCount: 120
  },
  reserveB: {
    directory: "/Sequence4",
    frameCount: 91
  }
} as const;

export const getSequenceFramePaths = (
  directory: string,
  frameCount: number
) => {
  return Array.from({ length: frameCount }, (_, index) => {
    const frame = String(index + 1).padStart(3, "0");
    return `${directory}/${SEQUENCE_FRAME_TEMPLATE}-${frame}.jpg`;
  });
};

export const PROJECTS = [
  {
    title: "FitnessAI.in",
    stack: "React, Node.js, Generative AI, AWS",
    metric: "Live ↗",
    detail: "AI-powered fitness platform generating personalized workout & meal plans. Production-deployed, serving active users end-to-end.",
    href: "https://fitnessai.in"
  },
  {
    title: "Game Strategy Analytics",
    stack: "React, Python, FastAPI, DuckDB",
    metric: "4×",
    detail: "Sports analytics platform uncovering strategic patterns in gameplay data via interactive dashboards and automated statistical pipelines.",
    href: null
  },
  {
    title: "Amadeus Enterprise",
    stack: "Angular, React, TypeScript, REST APIs",
    metric: "50%",
    detail: "Reusable UI component library slashing airline customer onboarding timelines in half across global enterprise deployments.",
    href: null
  }
] as const;

export const EXPERIENCE = [
  {
    company: "Amadeus IT",
    role: "Software Development Engineer / APM",
    period: "Feb 2024 – Present",
    location: "Bengaluru, Karnataka",
    bullets: [
      "Built enterprise airline web apps using Angular, React, TypeScript & Angular Material for global airline customers.",
      "Authored reusable UI components cutting customization effort and implementation timelines by ~50%.",
      "Integrated frontend apps with RESTful APIs for seamless data exchange across distributed systems.",
      "Optimised performance via lazy loading, efficient component design, and maintainable state management.",
      "Collaborated with PMs, UX designers, and backend engineers to ship scalable, user-centric features."
    ]
  },
  {
    company: "Samsung PRISM",
    role: "Machine Learning Research Intern",
    period: "Jun 2023 – Dec 2023",
    location: "Noida, India",
    bullets: [
      "Built a Music Genre Classification system using CNNs — full pipeline from audio preprocessing to model evaluation.",
      "Processed audio datasets with Python, TensorFlow/Keras, NumPy, and Pandas using spectrogram-based features.",
      "Collaborated with Samsung researchers on hyperparameter tuning and accuracy benchmarking."
    ]
  }
] as const;

export const EDUCATION = [
  {
    institution: "Golden Gate University",
    degree: "MBA — Product",
    location: "San Francisco",
    period: "May 2026",
    gpa: "GPA 3.68"
  },
  {
    institution: "Amity University Noida",
    degree: "B.Tech — CS & Engineering, Cloud Computing",
    location: "Noida",
    period: "June 2024",
    gpa: "CGPA 8.32"
  }
] as const;

