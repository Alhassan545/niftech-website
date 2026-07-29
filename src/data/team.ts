export interface TeamMember {
  id: string;
  name: string;
  title: string;
  department: "leadership" | "technical";
  bio: string;
  skills: string[];
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  linkedin?: string;
  email?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "alhassan-koroma",
    name: "Engr. Alhassan Koroma",
    title: "Founder & CEO",
    department: "leadership",
    bio: "Engr. Alhassan Koroma is a cybersecurity and ICT professional with extensive hands-on experience across government institutions, international humanitarian organizations, and the technology sector. He holds an MSc in Information & Communication Engineering from Huazhong University of Science and Technology (HUST), China, and a B.Sc. (Hons) in Computer Science from Njala University. He is CompTIA A+ and Network+ certified, with additional training in Cybersecurity and Ethical Hacking. His career spans roles as ICT Officer and Network Administrator at the Ministry of Agriculture, IT Officer at Cap Anamur German Emergency Doctors, and Data Entry Officer at the Electoral Commission of Sierra Leone. He founded NIFTECH to deliver professional, affordable cybersecurity and IT solutions to organizations across Sierra Leone, Africa, and internationally.",
    skills: [
      "Cybersecurity",
      "Network Administration",
      "Strategic Leadership",
      "ICT Infrastructure",
      "Systems Installation & Configuration",
      "Technical Problem-Solving",
      "Documentation & Reporting",
    ],
    image: "/images/alhassan.png",
    linkedin: "https://www.linkedin.com/company/niftech",
    email: "alhassankoroma54@gmail.com",
  },
  {
    id: "roland-v-musa",
    name: "Roland V Musa",
    title: "Co-Founder & Technical Specialist",
    department: "technical",
    bio: "Roland Victor Musa is a cybersecurity professional, cloud security engineer, network administrator, and tech entrepreneur, and Co-Founder of NIFTECH. He helps organizations secure, scale, and modernize their digital environments through practical cybersecurity, cloud, and infrastructure solutions. He brings hands-on experience in threat analysis, vulnerability assessment, penetration testing, incident response, SIEM monitoring, firewall configuration, and AWS cloud security. His background also includes GRC work across ISO 27001, SOC 2, and NIST, as well as enterprise IT support, Active Directory administration, and secure network operations. Roland currently serves as an IT Infrastructure and Cybersecurity Officer at BRAC Microfinance SL Limited. He has also trained and mentored aspiring cybersecurity professionals in ethical hacking, network security, and defensive operations. His experience includes delivering hands-on instruction, developing lab exercises, and helping students and professionals build practical security skills. His technical toolkit includes Nmap, Wireshark, Metasploit, Burp Suite, Hydra, Wazuh, Splunk, FortiGate firewalls, AWS EC2, WAF, Active Directory, Python, Bash, SQL, and Linux administration. He is certified by Cisco, Microsoft, AWS, Red Hat, and TryHackMe, and holds a Bachelor's degree in Cybersecurity & Administration of Networks and Computer Systems, along with an Associate Degree in Mathematics, Computer Science & Physics. Roland was selected from over 20,000 applicants across West and Central Africa for the UNDP-Give1 Cybersecurity Program in Dakar, and represented Sierra Leone at the ECOWAS Cybersecurity CTF Competition in Ghana, further demonstrating his ability in competitive, real-world cyber defense.",
    skills: [
      "Penetration Testing",
      "Vulnerability Assessment",
      "Cloud Security (AWS EC2, WAF)",
      "Network Administration",
      "SIEM Monitoring (Wazuh, Splunk)",
      "Incident Response",
      "Firewall Configuration (FortiGate)",
      "Active Directory",
      "Python / Bash Automation",
      "GRC & Compliance (ISO 27001, SOC 2, NIST)",
      "Linux Administration",
      "Cybersecurity Training & Mentorship",
    ],
    image: "/images/roland.jpeg",
    linkedin: "https://ma.linkedin.com/in/roland-victor-musa-b4a263199",
    email: "rolandvictormusa@gmail.com",
  },
  {
    id: "engr-dominic",
    name: "Engr. Dominic",
    title: "Digital Transformation Leader / Software Engineer / GovTech Specialist",
    department: "leadership",
    bio: "Accomplished Digital Transformation Leader, Software Engineer, and GovTech specialist with over 15 years of experience delivering technology solutions in public and development sectors. He holds an MSc in Software Engineering and an MSc in Information Security and Digital Forensics, and offers expertise in digital transformation, enterprise architecture, ICT4D, product development, systems engineering, and technology strategy. He has a strong record of leading multidisciplinary teams, implementing scalable digital platforms, developing technology policies, and managing complex donor-funded projects. Recognized for driving innovation, enhancing digital governance, and delivering technology-enabled solutions that improve public service delivery and organizational performance.",
    skills: [
      "Digital Transformation",
      "Software Engineering",
      "GovTech",
      "Enterprise Architecture",
      "ICT4D",
      "Information Security",
      "Digital Forensics",
      "Technology Strategy",
      "Systems Engineering",
      "Product Development",
    ],
    image: "/images/domi.jpg",
    imageAlt: "Engr. Dominic, Digital Transformation Leader, Software Engineer and GovTech Specialist",
    imagePosition: "center 15%",
  },
  {
    id: "alpha-mamoud-jalloh",
    name: "Alpha Mamoud Jalloh",
    title: "ICT / Database Officer",
    department: "technical",
    bio: "Alpha Mamoud Jalloh is a dedicated and experienced ICT/Database Officer at NIFTECH, bringing a comprehensive skill set and a strong passion for technology-driven solutions to the organization. With a Bachelor of Science degree in Computer Science, he possesses a solid educational foundation in information technology and database management. His role encompasses database design and development, ensuring the creation and maintenance of efficient, scalable, and secure relational databases using MySQL, PostgreSQL, and SQL Server. Alpha also contributes to website development and management, supporting the design and maintenance of client websites with a focus on data integration, user accessibility, and performance. He provides in-house IT support, troubleshooting hardware and software issues, implementing data security measures, and supporting backup and recovery protocols. His skills include HTML, CSS, JavaScript, front-end frameworks, database systems, network setup and maintenance, ODK, and KoboCollect. Fluent in English, Krio, and Fullah, with intermediate French proficiency, he strengthens NIFTECH's ability to work across diverse teams and projects.",
    skills: [
      "Database Management",
      "Web Development",
      "ICT Support",
      "MySQL",
      "PostgreSQL",
      "SQL Server",
      "ODK",
      "KoboCollect",
      "Network Support",
      "Data Security",
    ],
    image: "/images/alpha-jalloh.png",
  },
];

export function getTeamByDepartment(dept: TeamMember["department"]): TeamMember[] {
  return teamMembers.filter((m) => m.department === dept);
}

export const departments = [
  { id: "leadership" as const, label: "Leadership", description: "Founding vision and strategic direction" },
  { id: "technical" as const, label: "Technical Team", description: "Engineering, security, and technical delivery" },
];
