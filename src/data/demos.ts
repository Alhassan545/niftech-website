export interface Demo {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  features: string[];
  targetUsers: string[];
  modules: string[];
}

export const demos: Demo[] = [
  {
    slug: "school-management",
    name: "SchoolFlow",
    tagline: "Complete School Management System",
    description:
      "A comprehensive digital platform for managing students, teachers, classes, attendance, grades, fee collection, and school administration. Designed for primary, secondary, and tertiary institutions.",
    category: "Education",
    icon: "GraduationCap",
    color: "from-blue-600 to-indigo-600",
    features: [
      "Student registration & profiles",
      "Class & timetable management",
      "Attendance tracking",
      "Grade & exam management",
      "Fee collection & invoicing",
      "Teacher dashboards",
      "Parent portal access",
      "Report generation",
    ],
    targetUsers: ["Schools", "Universities", "Training centers", "Educational institutions"],
    modules: ["Students", "Teachers", "Classes", "Attendance", "Grades", "Fees", "Reports"],
  },
  {
    slug: "hr-management",
    name: "HR Command",
    tagline: "Human Resource Management System",
    description:
      "Streamline employee management, recruitment, payroll tracking, leave requests, performance reviews, and organizational structure with a modern HR dashboard.",
    category: "Human Resources",
    icon: "Users",
    color: "from-emerald-600 to-teal-600",
    features: [
      "Employee directory & profiles",
      "Recruitment pipeline",
      "Leave management",
      "Payroll tracking",
      "Performance reviews",
      "Department management",
      "Attendance integration",
      "Document management",
    ],
    targetUsers: ["SMEs", "NGOs", "Corporates", "Government offices"],
    modules: ["Employees", "Recruitment", "Leave", "Payroll", "Performance", "Departments"],
  },
  {
    slug: "inventory",
    name: "StockPulse",
    tagline: "Inventory & Stock Management System",
    description:
      "Track products, manage stock levels, handle suppliers, process orders, and generate inventory reports with a clean, efficient dashboard interface.",
    category: "Operations",
    icon: "Package",
    color: "from-orange-500 to-amber-600",
    features: [
      "Product catalog management",
      "Stock level tracking",
      "Supplier management",
      "Purchase order creation",
      "Low stock alerts",
      "Warehouse management",
      "Barcode support ready",
      "Inventory reports & analytics",
    ],
    targetUsers: ["Retailers", "Warehouses", "Distributors", "SMEs"],
    modules: ["Products", "Stock", "Suppliers", "Orders", "Warehouses", "Reports"],
  },
  {
    slug: "business-dashboard",
    name: "BizPulse",
    tagline: "Executive Business Intelligence Dashboard",
    description:
      "A powerful executive dashboard providing real-time business metrics, revenue tracking, customer analytics, team performance, and operational KPIs at a glance.",
    category: "Business Intelligence",
    icon: "BarChart3",
    color: "from-purple-600 to-violet-600",
    features: [
      "Revenue & sales tracking",
      "Customer analytics",
      "Team performance metrics",
      "Project status overview",
      "Financial summaries",
      "Goal tracking",
      "Activity feeds",
      "Export reports",
    ],
    targetUsers: ["Executives", "Business owners", "Managers", "Startups"],
    modules: ["Overview", "Revenue", "Customers", "Projects", "Team", "Reports"],
  },
  {
    slug: "prison-management",
    name: "PrisonOps",
    tagline: "Correctional Facility Management System",
    description:
      "A secure, institutional-grade management system for correctional facilities. Manage inmate records, staff operations, cell allocation, visitor logs, incidents, and administrative workflows.",
    category: "Institutional",
    icon: "Building2",
    color: "from-slate-700 to-slate-900",
    features: [
      "Inmate record management",
      "Cell allocation & housing",
      "Visitor registration & logging",
      "Incident reporting",
      "Case tracking & parole",
      "Staff duty roster",
      "Movement logging",
      "Administrative dashboard",
    ],
    targetUsers: ["Correctional facilities", "Government agencies", "Justice departments"],
    modules: ["Inmates", "Cells", "Visitors", "Incidents", "Cases", "Staff", "Movement", "Dashboard"],
  },
  {
    slug: "clinic-management",
    name: "ClinicSecure",
    tagline: "Clinic & Patient Administration System",
    description:
      "A digital patient management system for clinics and small healthcare providers. Handle appointments, patient records, prescriptions, billing, and clinical reporting.",
    category: "Healthcare",
    icon: "Heart",
    color: "from-red-500 to-rose-600",
    features: [
      "Patient registration & records",
      "Appointment scheduling",
      "Prescription management",
      "Billing & invoicing",
      "Doctor dashboards",
      "Medical history tracking",
      "Lab result recording",
      "Clinical reports",
    ],
    targetUsers: ["Clinics", "Health centers", "Small hospitals", "Private practices"],
    modules: ["Patients", "Appointments", "Prescriptions", "Billing", "Doctors", "Reports"],
  },
  {
    slug: "customer-management",
    name: "ClientHub",
    tagline: "Customer Relationship Management System",
    description:
      "Manage customer interactions, sales pipelines, communication logs, and relationship tracking with a clean CRM dashboard designed for growing businesses.",
    category: "Sales & CRM",
    icon: "UserCircle",
    color: "from-cyan-500 to-blue-600",
    features: [
      "Contact management",
      "Sales pipeline tracking",
      "Communication logs",
      "Deal management",
      "Task & follow-up reminders",
      "Customer segmentation",
      "Activity timeline",
      "Performance analytics",
    ],
    targetUsers: ["Sales teams", "SMEs", "Service companies", "Consultancies"],
    modules: ["Contacts", "Deals", "Pipeline", "Tasks", "Communications", "Analytics"],
  },
  {
    slug: "booking-system",
    name: "BookIt",
    tagline: "Online Booking & Appointment System",
    description:
      "A flexible booking platform for scheduling appointments, reservations, and consultations. Perfect for service businesses, consultancies, and professional offices.",
    category: "Scheduling",
    icon: "Calendar",
    color: "from-pink-500 to-fuchsia-600",
    features: [
      "Online appointment booking",
      "Calendar management",
      "Service catalog",
      "Client self-service portal",
      "Email notifications",
      "Staff scheduling",
      "Booking confirmations",
      "Availability management",
    ],
    targetUsers: ["Consultancies", "Service businesses", "Clinics", "Offices"],
    modules: ["Bookings", "Calendar", "Services", "Clients", "Staff", "Settings"],
  },
];

export function getDemoBySlug(slug: string): Demo | undefined {
  return demos.find((d) => d.slug === slug);
}
