export interface TeamMember {
  id: string;
  name: string;
  title: string;
  department: "leadership" | "technical";
  bio: string;
  skills: string[];
  image: string;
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
];

export function getTeamByDepartment(dept: TeamMember["department"]): TeamMember[] {
  return teamMembers.filter((m) => m.department === dept);
}

export const departments = [
  { id: "leadership" as const, label: "Leadership", description: "Founding vision and strategic direction" },
  { id: "technical" as const, label: "Technical Team", description: "Engineering, security, and technical delivery" },
];
