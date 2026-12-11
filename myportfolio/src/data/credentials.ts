
export type CredentialItem = {
  id: string;
  title: string;
  organisation: string;
  period: string;
  status?: string;
  description: string;
  details: string[];
};

export type CredentialGroup = {
  id: "experience" | "education";
  heading: string;
  eyebrow: string;
  items: CredentialItem[];
};

export const credentialGroups: CredentialGroup[] = [
  {
    id: "experience",
    heading: "Experience",
    eyebrow: "WHERE I'VE WORKED",
    items: [
      {
        id: "amez-cloud",
        title: "Full Stack Developer",
        organisation: "Amez Cloud Operations",
        period: "Feb 2024 – Mar 2026",
        description:
          "Built web applications and digital platforms, working across frontend interfaces and backend services to deliver responsive, scalable and secure digital solutions.",
        details: [
          "Developed web applications and digital platforms.",
          "Designed and implemented responsive user interfaces.",
          "Integrated backend services and application functionality.",
          "Worked on performance optimisation and secure digital solutions.",
        ],
      },
      {
        id: "the-leons",
        title: "Co-Founder & Social Media Management",
        organisation: "The Leons Online Store",
        period: "Oct 2023 – Feb 2024",
        description:
          "Co-founded an online retail business and managed its social media presence, customer interactions and day-to-day business activities.",
        details: [
          "Created and published engaging social media content.",
          "Developed ideas and promotional content to increase sales.",
          "Handled customer enquiries and interactions.",
          "Assisted with business accounting and operations.",
        ],
      },
      {
        id: "erandi-super-center",
        title: "Supervisor",
        organisation: "Erandi Super Center",
        period: "Jun 2020 – Jan 2023",
        description:
          "Supervised daily retail operations, with responsibilities covering inventory, point-of-sale systems, accounting and operational processes.",
        details: [
          "Oversaw daily retail operations.",
          "Managed stock and inventory activities.",
          "Maintained point-of-sale (POS) system operations.",
          "Handled accounting-related tasks.",
          "Introduced basic digital recordkeeping to improve efficiency.",
        ],
      },
      {
        id: "piramal-glass",
        title: "Marketing Trainee",
        organisation: "Piramal Glass Ceylon PLC",
        period: "Dec 2018 – May 2019",
        description:
          "Worked with the Exports Marketing department, supporting documentation, shipping coordination and administrative activities.",
        details: [
          "Assisted with export documentation.",
          "Supported shipping coordination.",
          "Handled administrative tasks.",
          "Gained exposure to corporate communication and international trade practices.",
        ],
      },
    ],
  },
  {
    id: "education",
    heading: "Education",
    eyebrow: "WHAT I'VE STUDIED",
    items: [
      {
        id: "university-adelaide",
        title: "Master of Information Technology",
        organisation: "The University of Adelaide, Australia",
        period: "Jul 2026 – Present",
        status: "In progress",
        description:
          "Postgraduate study in Information Technology, specialising in Applied Artificial Intelligence.",
        details: [
          "Specialisation: Applied Artificial Intelligence.",
          "Currently undertaking postgraduate study.",
        ],
      },
      {
        id: "hnd-software",
        title: "Higher National Diploma in Software Engineering",
        organisation: "Open University of Sri Lanka",
        period: "Dec 2023 – Present",
        status: "As listed in CV",
        description:
          "A software engineering qualification designed around major computing fields and ACM/IEEE curriculum guidelines, with an emphasis on developing well-rounded software engineering skills.",
        details: [
          "Focus: Software Engineering.",
          "Group project: PetWatch, a web-based pet care management application.",
          "PetWatch included veterinary appointment scheduling, pet care information, doctor profiles and pet health records.",
        ],
      },
      {
        id: "bsc-business",
        title: "BSc (Hons) in Business Management",
        organisation: "NSBM Green University, Sri Lanka",
        period: "Jan 2017 – Dec 2020",
        status: "Completed",
        description:
          "Completed an honours degree specialising in Industrial Management, combining business management studies with research into the role of technology in business performance.",
        details: [
          "Specialisation: Industrial Management.",
          "GPA: 3.57 / 4.00.",
          "Award: Second Class Upper Division.",
          "Final-year research: Impact of ICT on the Performance of SMEs in Sri Lanka.",
        ],
      },
      {
        id: "harvard-cs50",
        title: "CS50's Introduction to Computer Science for Business Professionals",
        organisation: "Harvard University",
        period: "Oct 2021 – Dec 2021",
        status: "Completed",
        description:
          "Completed an online course exploring the relationship between computer science, programming and business applications.",
        details: [
          "Computational thinking and programming languages.",
          "Internet technologies and web development.",
          "Technology stacks and cloud computing for businesses.",
        ],
      },
      {
        id: "diploma-it",
        title: "Diploma in Information Technology with E-Commerce",
        organisation: "ESOFT Metro Campus",
        period: "Dec 2016 – Jul 2017",
        status: "Completed",
        description:
          "Completed a diploma covering foundational computing, software development, networking and digital technologies.",
        details: [
          "Computer fundamentals and office automation.",
          "Networking and web hosting.",
          "Software engineering.",
          "Graphics and animation.",
          "Programming: Java, C#.NET and ASP.NET.",
        ],
      },
      {
        id: "school",
        title: "GCE Ordinary Level & Advanced Level",
        organisation: "Vision International School / Kandy Girls' High School",
        period: "Jan 2013 – Dec 2016",
        status: "Completed",
        description:
          "Completed secondary education, including Ordinary Level and Advanced Level examinations in the Commerce stream.",
        details: [
          "GCE Ordinary Level: 5 A passes, 1 B pass and 3 C passes.",
          "GCE Advanced Level: 1 B pass and 2 C passes.",
          "Stream: Commerce.",
        ],
      },
    ],
  },
];
