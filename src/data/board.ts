export interface BoardMember {
  id: string;
  name: string;
  title: string;
  role: string;
  image: string;
  summary: string;
  highlights: string[];
  expertise: string[];
  cvUrl?: string;
}

export const boardMembers: BoardMember[] = [
  {
    id: "dr-abu-bakarr-karim",
    name: "Dr. Abu Bakarr Karim",
    title: "Board Member & Strategic Investor",
    role: "50% Shareholder",
    image: "/images/board-karim.jpg",
    summary:
      "Dr. Abu Bakarr Karim is a distinguished diplomat, medical professional, and international development strategist who serves as a Board Member and Strategic Investor of NIFTECH, holding a 50% shareholding in the company. As Ambassador Extraordinary and Plenipotentiary of the Republic of Sierra Leone to the People's Republic of China and a Board Member of the International Fund for Agricultural Development (IFAD), he brings world-class governance experience, deep international networks, and a proven record of investment and institutional leadership across Africa and Asia.",
    highlights: [
      "Ambassador Extraordinary and Plenipotentiary of Sierra Leone to the People's Republic of China",
      "Board Member, International Fund for Agricultural Development (IFAD)",
      "MBBS (General Medicine) — University of Brighton, UK; MSc Clinical Trials — City University, London",
      "Extensive experience in investment strategy, agricultural development, and public-private partnerships across Africa and Asia",
      "Harvard Ministerial Leadership Forum (2021); published clinical researcher",
    ],
    expertise: [
      "Strategic Investment",
      "International Diplomacy",
      "Corporate Governance",
      "Public-Private Partnerships",
      "AgriTech & Development",
      "Institutional Leadership",
      "Africa-Asia Trade Relations",
      "HealthTech",
    ],
    cvUrl: "/downloads/amb-karim-cv.pdf",
  },
];
