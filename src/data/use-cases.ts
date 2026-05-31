export interface UseCase {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  outcome: string;
  icon: string;
  color: string;
}

export const useCases: UseCase[] = [
  {
    id: "sme-digital",
    title: "SME Digital Transformation",
    client: "Growing Freetown-Based Enterprise",
    industry: "Small & Medium Business",
    challenge: "A mid-sized business was running on manual processes with no digital presence, leading to data loss risks, slow operations, and missed opportunities.",
    solution: "NIFTECH delivered a modern corporate website, internal process automation, cloud email setup, and cybersecurity hardening — all within a single engagement.",
    outcome: "70% reduction in manual processes, secure digital operations, and a professional online presence that attracts new clients.",
    icon: "Store",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "school-digitization",
    title: "School Administration Digitization",
    client: "Private Academy in Freetown",
    industry: "Education",
    challenge: "A school was managing student records, attendance, and fees manually on paper, leading to errors, lost records, and frustrated parents.",
    solution: "NIFTECH built a custom School Management System (SchoolFlow) with modules for enrollment, attendance, grades, fees, and parent communication.",
    outcome: "Complete digitization of school operations, 90% reduction in administrative errors, and real-time parent access to student progress.",
    icon: "GraduationCap",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "startup-security",
    title: "Startup Secure Digital Setup",
    client: "Tech Startup (Early Stage)",
    industry: "Technology / Startup",
    challenge: "A new tech startup needed to launch quickly but lacked foundational IT security, risking customer data and regulatory non-compliance from day one.",
    solution: "NIFTECH provided a startup security package: secure cloud infrastructure, email security, endpoint protection, access controls, and security awareness training.",
    outcome: "Launch-ready security posture, compliance with data protection requirements, and investor confidence in technical operations.",
    icon: "Rocket",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "ngo-collaboration",
    title: "NGO Communication & Collaboration",
    client: "International Health NGO",
    industry: "Non-Profit / NGO",
    challenge: "An NGO with multiple field offices had fragmented communication, unsecured file sharing, and no standardized IT policies — putting sensitive beneficiary data at risk.",
    solution: "NIFTECH deployed a unified collaboration platform, implemented encrypted communication channels, established IT security policies, and trained all staff on cyber hygiene.",
    outcome: "Unified communications across 5 offices, encrypted data handling, and full compliance with donor data protection requirements.",
    icon: "Heart",
    color: "from-rose-500 to-pink-600",
  },
  {
    id: "institutional-dashboard",
    title: "Institutional Dashboard Deployment",
    client: "Government Ministry",
    industry: "Government",
    challenge: "A government ministry needed real-time visibility into departmental operations but relied on spreadsheets and manual reports that were always outdated.",
    solution: "NIFTECH designed and deployed a secure operational dashboard with live data feeds, role-based access, and automated reporting for ministry leadership.",
    outcome: "Real-time operational visibility, 60% faster reporting cycles, and data-driven decision making at the leadership level.",
    icon: "Building2",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "correctional-workflow",
    title: "Correctional Facility Administration",
    client: "Correctional Services Authority",
    industry: "Justice / Government",
    challenge: "A correctional facility managed inmate records, visitation, and incident tracking through paper-based systems, leading to security risks and operational inefficiency.",
    solution: "NIFTECH conceptualized and prototyped a Prison Management System (PrisonOps) with modules for inmate records, cell management, visitor tracking, and incident reporting.",
    outcome: "Proof-of-concept validated, demonstrating potential for 80% reduction in administrative overhead and improved security audit trails.",
    icon: "Lock",
    color: "from-slate-500 to-gray-700",
  },
];
