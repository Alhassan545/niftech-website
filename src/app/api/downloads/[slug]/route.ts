import { NextRequest, NextResponse } from "next/server";

// ── Document content ──────────────────────────────────────────────
// Each document is a full HTML page with print-friendly CSS
// so it renders perfectly when opened and can be saved/printed as PDF.

function wrapHtml(title: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} — NIFTECH Digital Infrastructure</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1e293b; line-height: 1.7; background: #fff; }
  .page { max-width: 800px; margin: 0 auto; padding: 48px 40px; }
  .header { text-align: center; border-bottom: 3px solid #0f172a; padding-bottom: 32px; margin-bottom: 40px; }
  .logo-text { font-size: 28px; font-weight: 800; color: #0f172a; letter-spacing: 2px; }
  .logo-sub { font-size: 11px; letter-spacing: 3px; color: #d4a017; text-transform: uppercase; margin-top: 2px; }
  .doc-title { font-size: 24px; font-weight: 700; color: #0f172a; margin-top: 16px; }
  .doc-date { font-size: 12px; color: #64748b; margin-top: 6px; }
  h2 { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 36px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #e2e8f0; }
  h3 { font-size: 15px; font-weight: 600; color: #1e40af; margin-top: 24px; margin-bottom: 8px; }
  p { font-size: 13px; margin-bottom: 12px; color: #334155; }
  ul, ol { font-size: 13px; margin-left: 24px; margin-bottom: 12px; color: #334155; }
  li { margin-bottom: 6px; }
  .checklist li { list-style: none; margin-left: 0; padding-left: 24px; position: relative; }
  .checklist li::before { content: "☐"; position: absolute; left: 0; font-size: 14px; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 13px; }
  th { background: #0f172a; color: #fff; padding: 10px 12px; text-align: left; font-weight: 600; }
  td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; }
  tr:nth-child(even) td { background: #f8fafc; }
  .highlight-box { background: #eff6ff; border-left: 4px solid #1e40af; padding: 16px 20px; margin: 16px 0; border-radius: 0 8px 8px 0; }
  .highlight-box p { margin: 0; }
  .contact-box { background: #0f172a; color: #fff; padding: 24px; border-radius: 8px; margin-top: 32px; }
  .contact-box h3 { color: #d4a017; margin-top: 0; }
  .contact-box p, .contact-box a { color: #e2e8f0; font-size: 13px; }
  .contact-box a { color: #60a5fa; }
  .footer { text-align: center; margin-top: 40px; padding-top: 24px; border-top: 2px solid #e2e8f0; font-size: 11px; color: #94a3b8; }
  .badge { display: inline-block; background: #dbeafe; color: #1e40af; padding: 2px 10px; border-radius: 4px; font-size: 11px; font-weight: 600; margin-right: 6px; margin-bottom: 4px; }
  strong { color: #0f172a; }
  @media print { body { font-size: 12px; } .page { padding: 20px; } }
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <div class="logo-text">NIFTECH</div>
    <div class="logo-sub">Digital Infrastructure</div>
    <div class="doc-title">${title}</div>
    <div class="doc-date">Version 2.0 — ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long" })}</div>
  </div>
  ${body}
  <div class="contact-box">
    <h3>Contact NIFTECH</h3>
    <p><strong>Email:</strong> <a href="mailto:alhassankoroma54@gmail.com">alhassankoroma54@gmail.com</a></p>
    <p><strong>Phone:</strong> +232 76 646 665 / +212 617 227 085</p>
    <p><strong>Website:</strong> <a href="https://niftech-website.vercel.app">niftech-website.vercel.app</a></p>
    <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/company/niftech">linkedin.com/company/niftech</a></p>
  </div>
  <div class="footer">
    &copy; 2024–${new Date().getFullYear()} NIFTECH Digital Infrastructure. All Rights Reserved.<br>
    This document is confidential and intended for the named recipient only.
  </div>
</div>
</body>
</html>`;
}

// ────────────────────────────────────────────────────────────────────
// COMPANY PROFILE
// ────────────────────────────────────────────────────────────────────
function companyProfile(): string {
  return wrapHtml("Company Profile", `
  <h2>About NIFTECH</h2>
  <p>NIFTECH Digital Infrastructure is a registered, professional cybersecurity, IT infrastructure, and digital solutions company headquartered in Freetown, Sierra Leone. Founded by Engr. Alhassan Koroma — a CompTIA A+ and Network+ certified cybersecurity professional with an MSc in Information &amp; Communication Engineering from Huazhong University of Science and Technology (HUST), China — NIFTECH delivers world-class cybersecurity, cloud computing, enterprise systems, web development, and digital transformation solutions to organizations across Africa and internationally.</p>
  <p>NIFTECH was established with a singular mission: to provide professional, affordable, and accessible cybersecurity and technology solutions to organizations in Sierra Leone, West Africa, and beyond. We believe that every organization — regardless of size or budget — deserves access to enterprise-grade security and technology services.</p>

  <div class="highlight-box">
    <p><strong>Our Vision:</strong> To become the leading digital infrastructure and cybersecurity firm in West Africa, recognized for technical excellence, integrity, and measurable impact in protecting digital assets and enabling organizational growth.</p>
  </div>
  <div class="highlight-box">
    <p><strong>Our Mission:</strong> To deliver professional cybersecurity, IT infrastructure, cloud computing, and digital solutions that protect organizations, empower businesses, and drive digital transformation across Africa and globally.</p>
  </div>

  <h2>Our Divisions</h2>

  <h3>NIFTECH Secure — Cybersecurity Division</h3>
  <ul>
    <li>Vulnerability Assessment &amp; Penetration Testing (VAPT)</li>
    <li>Security Operations Center (SOC) Monitoring — 24/7 threat detection</li>
    <li>Incident Response &amp; Digital Forensics</li>
    <li>Security Awareness Training &amp; Phishing Simulations</li>
    <li>Cybersecurity Policy Development &amp; Compliance (ISO 27001, NIST, SOC 2)</li>
    <li>Firewall Configuration &amp; Network Security Management</li>
    <li>Email Security &amp; Anti-Phishing Solutions</li>
  </ul>

  <h3>NIFTECH Cloud — Cloud &amp; Hosting Division</h3>
  <ul>
    <li>AWS, Azure &amp; Google Cloud Solutions</li>
    <li>Cloud Security Architecture &amp; Zero-Trust Implementation</li>
    <li>Cloud Migration Strategy &amp; Execution</li>
    <li>Web Hosting — Shared, VPS, Dedicated &amp; Enterprise</li>
    <li>Domain Registration &amp; Business Email Hosting</li>
    <li>Hybrid &amp; Multi-Cloud Deployments</li>
    <li>Cloud Cost Optimization &amp; FinOps</li>
  </ul>

  <h3>NIFTECH Systems — Enterprise Software Division</h3>
  <ul>
    <li>School Management Systems (students, grades, attendance, parent portals)</li>
    <li>Hospital/Clinic Management Systems (patient records, billing, pharmacy)</li>
    <li>HR &amp; Payroll Management Systems</li>
    <li>Prison/Correctional Facility Management Systems</li>
    <li>Inventory &amp; Warehouse Management Systems</li>
    <li>CRM (Customer Relationship Management) Platforms</li>
    <li>Business Dashboards &amp; Analytics Platforms</li>
    <li>Booking &amp; Appointment Management Systems</li>
  </ul>

  <h3>NIFTECH Style Mart — Digital Commerce Division</h3>
  <ul>
    <li>E-Commerce Platform Development &amp; Management</li>
    <li>Online Store Setup (Shopify, WooCommerce, Custom)</li>
    <li>Payment Gateway Integration (Mobile Money, Card, Bank)</li>
    <li>Digital Marketplace Solutions</li>
    <li>Product Catalog &amp; Inventory Management</li>
  </ul>

  <h3>NIFTECH Labs — Innovation &amp; R&amp;D Division</h3>
  <ul>
    <li>AI &amp; Machine Learning Research</li>
    <li>IoT (Internet of Things) Solutions</li>
    <li>Blockchain &amp; Distributed Systems</li>
    <li>Prototype Development &amp; Proof of Concept</li>
    <li>Technology Strategy Consulting</li>
  </ul>

  <h2>Industries We Serve</h2>
  <p>
    <span class="badge">Government</span>
    <span class="badge">Financial Services</span>
    <span class="badge">Healthcare</span>
    <span class="badge">Education</span>
    <span class="badge">NGOs</span>
    <span class="badge">Telecom</span>
    <span class="badge">Retail &amp; E-Commerce</span>
    <span class="badge">Manufacturing</span>
    <span class="badge">Legal &amp; Professional</span>
  </p>

  <h2>Leadership</h2>
  <h3>Engr. Alhassan Koroma — Founder &amp; CEO</h3>
  <p>Cybersecurity and ICT professional with extensive experience across government institutions, international humanitarian organizations, and the technology sector. B.Sc. (Hons) in Computer Science from Njala University, Sierra Leone. MSc in Information &amp; Communication Engineering, Huazhong University of Science and Technology (HUST), China.</p>
  <p><strong>Certifications:</strong> CompTIA A+, CompTIA Network+, Cybersecurity &amp; Ethical Hacking (Multiple Platforms)</p>
  <p><strong>Experience:</strong> ICT Officer — Ministry of Agriculture, Sierra Leone | IT Officer — Cap Anamur German Emergency Doctors | Data Entry Officer — Electoral Commission of Sierra Leone</p>

  <h3>Roland V Musa — Technical Specialist / Co-Founder</h3>
  <p>Certified cybersecurity professional and network administrator. B.Sc. in Cybersecurity &amp; Administration of Networks and Computer Systems from ENSET Mohammedia, University Hassan II, Morocco. Certifications from Cisco, Microsoft, AWS, Red Hat, and TryHackMe.</p>

  <h2>Certifications &amp; Partnerships</h2>
  <ul>
    <li>CompTIA Authorized Partner</li>
    <li>AWS Registered Solutions Provider</li>
    <li>Microsoft Partner Network</li>
    <li>Cisco Networking Academy Alumni</li>
    <li>ISO 27001 Aligned Practices</li>
  </ul>

  <h2>Why Choose NIFTECH?</h2>
  <table>
    <tr><th>Advantage</th><th>Details</th></tr>
    <tr><td><strong>Certified Professionals</strong></td><td>Internationally recognized certifications in cybersecurity, networking, and cloud computing</td></tr>
    <tr><td><strong>Local Expertise, Global Standards</strong></td><td>Deep understanding of the African digital landscape with delivery to international standards</td></tr>
    <tr><td><strong>Affordable &amp; Accessible</strong></td><td>Enterprise-grade solutions at prices accessible to SMEs and growing organizations</td></tr>
    <tr><td><strong>End-to-End Solutions</strong></td><td>From security audits to web development to cloud migration — one trusted partner</td></tr>
    <tr><td><strong>Proven Track Record</strong></td><td>Successful delivery across government, NGOs, healthcare, education, and private sector</td></tr>
    <tr><td><strong>24/7 Support</strong></td><td>Round-the-clock monitoring and support for critical systems</td></tr>
  </table>
  `);
}

// ────────────────────────────────────────────────────────────────────
// SERVICE BROCHURE
// ────────────────────────────────────────────────────────────────────
function serviceBrochure(): string {
  return wrapHtml("Service Brochure", `
  <div class="highlight-box">
    <p>NIFTECH Digital Infrastructure offers a complete suite of cybersecurity, IT infrastructure, cloud computing, web development, and digital transformation services designed to protect your organization, streamline operations, and drive growth.</p>
  </div>

  <h2>Category 1: Cybersecurity Services</h2>

  <h3>Vulnerability Assessment &amp; Penetration Testing (VAPT)</h3>
  <p>We identify security weaknesses in your systems before attackers do. Our team uses industry-standard tools (Nmap, Wireshark, Metasploit, Burp Suite) to simulate real-world attacks, provide detailed vulnerability reports, and deliver actionable remediation guidance.</p>
  <ul>
    <li>External &amp; internal vulnerability scanning</li>
    <li>Web application penetration testing</li>
    <li>Network penetration testing</li>
    <li>Detailed risk report with severity ratings</li>
    <li>Remediation roadmap with priority ranking</li>
    <li>Executive summary for leadership</li>
  </ul>

  <h3>Security Operations &amp; Monitoring</h3>
  <p>Continuous monitoring of your digital environment to detect, analyze, and respond to security threats in real time.</p>
  <ul>
    <li>24/7 SIEM monitoring (Wazuh, Splunk)</li>
    <li>Threat detection &amp; alerting</li>
    <li>Incident investigation &amp; escalation</li>
    <li>Monthly security posture reports</li>
    <li>Threat intelligence briefings</li>
  </ul>

  <h3>Incident Response &amp; Recovery</h3>
  <p>When a security breach occurs, every minute counts. Our incident response team helps you contain threats, investigate root causes, and recover operations quickly.</p>
  <ul>
    <li>Emergency response (24-hour SLA)</li>
    <li>Forensic investigation &amp; evidence preservation</li>
    <li>Containment &amp; eradication</li>
    <li>Recovery &amp; system restoration</li>
    <li>Post-incident review &amp; lessons learned</li>
  </ul>

  <h3>Security Awareness Training</h3>
  <p>Your people are your first line of defense. We deliver engaging, practical cybersecurity training that reduces human risk.</p>
  <ul>
    <li>Phishing simulation campaigns</li>
    <li>Interactive training modules</li>
    <li>Role-based security training</li>
    <li>Compliance awareness (GDPR, data protection)</li>
    <li>Quarterly refresher sessions</li>
  </ul>

  <h3>Cybersecurity Policy &amp; Compliance</h3>
  <p>We develop security policies, frameworks, and compliance programs aligned with international standards.</p>
  <ul>
    <li>Information Security Policy Suite</li>
    <li>Compliance gap analysis (ISO 27001, NIST, SOC 2)</li>
    <li>Risk assessment &amp; register development</li>
    <li>Audit preparation &amp; support</li>
  </ul>

  <h2>Category 2: IT Infrastructure &amp; Managed Services</h2>

  <h3>Network Design &amp; Administration</h3>
  <p>Professional network design, installation, and ongoing administration for organizations of all sizes.</p>
  <ul>
    <li>Network architecture design</li>
    <li>Router, switch &amp; firewall configuration</li>
    <li>VLAN segmentation &amp; access control</li>
    <li>Wi-Fi planning &amp; deployment</li>
    <li>Network performance monitoring</li>
  </ul>

  <h3>Server &amp; Systems Administration</h3>
  <p>Setup, configuration, and management of on-premises and cloud servers.</p>
  <ul>
    <li>Windows Server &amp; Linux administration</li>
    <li>Active Directory setup &amp; management</li>
    <li>Virtualization (VMware, Hyper-V)</li>
    <li>Patch management &amp; updates</li>
    <li>Performance monitoring &amp; capacity planning</li>
  </ul>

  <h3>Managed IT Support</h3>
  <p>Outsource your IT operations to our dedicated team for reliable, cost-effective technical support.</p>
  <ul>
    <li>Help Desk — Level 1, 2, and 3 support</li>
    <li>Remote &amp; on-site support</li>
    <li>IT asset management</li>
    <li>User onboarding &amp; offboarding</li>
    <li>Monthly service reports &amp; dedicated account manager</li>
  </ul>

  <h3>Backup &amp; Disaster Recovery</h3>
  <p>Protect your data and ensure business continuity with comprehensive backup and recovery solutions.</p>
  <ul>
    <li>Automated backup configuration</li>
    <li>Off-site &amp; cloud backup solutions</li>
    <li>Disaster recovery planning &amp; testing</li>
    <li>Business continuity documentation</li>
    <li>RPO/RTO optimization</li>
  </ul>

  <h2>Category 3: Cloud Computing</h2>

  <h3>Cloud Migration</h3>
  <p>Move your workloads to the cloud securely and efficiently.</p>
  <ul>
    <li>Cloud readiness assessment</li>
    <li>Migration strategy &amp; planning</li>
    <li>Data &amp; application migration</li>
    <li>Staff training &amp; post-migration optimization</li>
  </ul>

  <h3>Cloud Security</h3>
  <p>Secure your cloud environments with best-practice architecture and controls.</p>
  <ul>
    <li>Cloud security posture assessment</li>
    <li>IAM policy configuration</li>
    <li>Web Application Firewall (WAF) setup</li>
    <li>Encryption at rest &amp; in transit</li>
    <li>Compliance monitoring</li>
  </ul>

  <h3>Cloud Infrastructure Setup</h3>
  <p>Design and deploy scalable, cost-effective cloud infrastructure on AWS, Azure, or Google Cloud.</p>
  <ul>
    <li>Compute, storage &amp; networking</li>
    <li>Auto-scaling &amp; load balancing</li>
    <li>Cost optimization &amp; billing alerts</li>
    <li>Infrastructure as Code (IaC)</li>
  </ul>

  <h2>Category 4: Web Development &amp; Digital Solutions</h2>

  <h3>Custom Website Development</h3>
  <p>Modern, responsive, SEO-optimized websites built with Next.js, React, and WordPress.</p>
  <ul>
    <li>Custom UI/UX design</li>
    <li>Content Management System (CMS)</li>
    <li>SEO optimization &amp; performance tuning</li>
    <li>12-month support &amp; maintenance</li>
  </ul>

  <h3>Web Application Development</h3>
  <p>Custom web applications tailored to your business needs with robust security.</p>

  <h3>E-Commerce Solutions</h3>
  <p>Online stores that convert visitors into customers with payment gateway integration.</p>

  <h2>Category 5: Custom Software Development</h2>
  <table>
    <tr><th>System</th><th>Key Features</th></tr>
    <tr><td>School Management</td><td>Student records, attendance, grades, parent portals, timetable</td></tr>
    <tr><td>Hospital/Clinic Management</td><td>Patient records, appointments, billing, pharmacy, lab results</td></tr>
    <tr><td>HR &amp; Payroll</td><td>Employee management, leave tracking, payroll, recruitment</td></tr>
    <tr><td>Inventory Management</td><td>Stock tracking, orders, suppliers, warehouse management</td></tr>
    <tr><td>CRM</td><td>Customer contacts, deals, pipeline, communications</td></tr>
    <tr><td>Booking Systems</td><td>Appointments, services, calendars, online payments</td></tr>
    <tr><td>Prison Management</td><td>Inmate records, cell assignments, visitors, incident tracking</td></tr>
    <tr><td>Business Dashboards</td><td>Real-time KPIs, analytics, automated reporting</td></tr>
  </table>

  <h2>Category 6: Training &amp; Capacity Building</h2>
  <ul>
    <li>Cybersecurity Awareness Training</li>
    <li>IT Skills Development Programs</li>
    <li>Certification Prep (CompTIA A+, Network+, Security+, Cisco CCNA, AWS)</li>
    <li>Custom Corporate Training &amp; Train-the-Trainer Programs</li>
    <li>Hands-On Labs &amp; Workshops</li>
  </ul>

  <h2>Service Packages</h2>
  <table>
    <tr><th>Package</th><th>Ideal For</th><th>Includes</th></tr>
    <tr><td><strong>Starter</strong></td><td>Small businesses, startups</td><td>Security assessment, basic IT support, website</td></tr>
    <tr><td><strong>Professional</strong></td><td>Growing organizations</td><td>Full security suite, managed IT, cloud setup</td></tr>
    <tr><td><strong>Enterprise</strong></td><td>Large organizations</td><td>24/7 SOC, dedicated team, custom systems</td></tr>
    <tr><td><strong>Custom</strong></td><td>Specific needs</td><td>Tailored engagement based on requirements</td></tr>
  </table>

  <h2>How We Work</h2>
  <ol>
    <li><strong>Discovery &amp; Consultation</strong> — Free initial consultation to understand your needs</li>
    <li><strong>Assessment &amp; Proposal</strong> — Detailed proposal with scope, timeline, and pricing</li>
    <li><strong>Implementation</strong> — Professional delivery with clear milestones</li>
    <li><strong>Testing &amp; Review</strong> — Quality assurance and client review</li>
    <li><strong>Handover &amp; Training</strong> — Documentation and team training</li>
    <li><strong>Ongoing Support</strong> — Continuous monitoring and support</li>
  </ol>
  `);
}

// ────────────────────────────────────────────────────────────────────
// CYBERSECURITY CHECKLIST
// ────────────────────────────────────────────────────────────────────
function cybersecurityChecklist(): string {
  return wrapHtml("Cybersecurity Checklist", `
  <div class="highlight-box">
    <p>This checklist provides a practical, actionable guide for organizations to evaluate and strengthen their cybersecurity posture. Print this document and check off each item to assess your current security state. Items left unchecked indicate areas requiring immediate attention.</p>
  </div>

  <h2>Section 1: Access Control &amp; Authentication</h2>
  <ul class="checklist">
    <li>All user accounts have strong, unique passwords (minimum 12 characters, mixed case, numbers, symbols)</li>
    <li>Multi-Factor Authentication (MFA) is enabled for all critical accounts</li>
    <li>Administrative accounts are separate from regular user accounts</li>
    <li>User access is granted on the principle of least privilege</li>
    <li>Former employees and contractors have access revoked immediately upon departure</li>
    <li>Access rights are reviewed at least quarterly</li>
    <li>Password policy is documented and enforced organization-wide</li>
    <li>Shared accounts are eliminated or strictly controlled</li>
    <li>Remote access requires VPN and MFA</li>
    <li>Privileged Access Management (PAM) is implemented for admin accounts</li>
  </ul>

  <h2>Section 2: Network Security</h2>
  <ul class="checklist">
    <li>Firewall is configured and actively monitored</li>
    <li>Network is segmented (VLANs) to separate critical systems from general traffic</li>
    <li>Wi-Fi networks use WPA3 or WPA2-Enterprise encryption</li>
    <li>Guest Wi-Fi is isolated from the corporate network</li>
    <li>Intrusion Detection/Prevention System (IDS/IPS) is deployed</li>
    <li>Network traffic is monitored for anomalies</li>
    <li>Unnecessary ports and services are disabled</li>
    <li>DNS filtering is enabled to block malicious domains</li>
    <li>VPN is configured for all remote access</li>
    <li>Network diagrams are documented and up to date</li>
  </ul>

  <h2>Section 3: Endpoint Security</h2>
  <ul class="checklist">
    <li>Antivirus/anti-malware software is installed on all endpoints</li>
    <li>All operating systems are kept up to date with latest security patches</li>
    <li>Auto-update is enabled for all software where possible</li>
    <li>Endpoint Detection &amp; Response (EDR) solution is deployed</li>
    <li>USB and removable media usage is controlled</li>
    <li>Full disk encryption is enabled on all laptops and mobile devices</li>
    <li>Mobile Device Management (MDM) is implemented for company devices</li>
    <li>Screen lock is enforced after 5 minutes of inactivity</li>
    <li>Software inventory is maintained and only authorized software is permitted</li>
    <li>Legacy/unsupported operating systems have been replaced or isolated</li>
  </ul>

  <h2>Section 4: Data Protection &amp; Backup</h2>
  <ul class="checklist">
    <li>All sensitive data is classified and labeled (public, internal, confidential, restricted)</li>
    <li>Data encryption is applied at rest and in transit</li>
    <li>Regular backups are performed (daily for critical data)</li>
    <li>Backups are stored in a separate, secure location (off-site or cloud)</li>
    <li>Backup restoration is tested at least quarterly</li>
    <li>Data retention policy is documented and followed</li>
    <li>Personal data processing complies with applicable data protection laws</li>
    <li>Secure file sharing solutions are used (not personal email or consumer cloud)</li>
    <li>Database access is restricted and logged</li>
    <li>Data Loss Prevention (DLP) controls are in place</li>
  </ul>

  <h2>Section 5: Email Security</h2>
  <ul class="checklist">
    <li>Email filtering/gateway is configured to block spam and phishing</li>
    <li>SPF, DKIM, and DMARC records are configured for all domains</li>
    <li>Employees are trained to recognize phishing emails</li>
    <li>Suspicious email reporting mechanism is in place</li>
    <li>Attachments from unknown senders are scanned before opening</li>
    <li>External email labels/banners are displayed to warn users</li>
    <li>Email archiving and retention policy is implemented</li>
    <li>Auto-forwarding to external addresses is disabled or monitored</li>
    <li>Executive accounts have enhanced protection against impersonation</li>
    <li>Regular phishing simulation tests are conducted</li>
  </ul>

  <h2>Section 6: Security Awareness &amp; Training</h2>
  <ul class="checklist">
    <li>All employees complete cybersecurity awareness training upon hire</li>
    <li>Annual refresher training is mandatory for all staff</li>
    <li>Role-specific security training is provided (e.g., developers, finance)</li>
    <li>Phishing simulation campaigns are conducted quarterly</li>
    <li>Security policies are accessible and acknowledged by all employees</li>
    <li>Incident reporting procedures are clearly communicated</li>
    <li>Social engineering awareness is included in training</li>
    <li>Security awareness posters/reminders are displayed</li>
    <li>New threat briefings are shared with relevant staff</li>
    <li>Security champions are identified in each department</li>
  </ul>

  <h2>Section 7: Incident Response &amp; Recovery</h2>
  <ul class="checklist">
    <li>Incident Response Plan (IRP) is documented and approved</li>
    <li>Incident response team is identified with clear roles and responsibilities</li>
    <li>Contact information for incident response is readily available</li>
    <li>Incident classification matrix is defined (severity levels)</li>
    <li>Incident response procedures are tested annually (tabletop exercises)</li>
    <li>Communication plan for stakeholders during incidents is prepared</li>
    <li>Forensic evidence preservation procedures are documented</li>
    <li>Post-incident review process is established</li>
    <li>Disaster Recovery Plan (DRP) is documented and tested</li>
    <li>Business Continuity Plan (BCP) covers critical systems and processes</li>
  </ul>

  <h2>Section 8: Physical Security</h2>
  <ul class="checklist">
    <li>Server rooms and network equipment are in locked, access-controlled areas</li>
    <li>Visitor access is logged and escorted in sensitive areas</li>
    <li>CCTV or surveillance covers critical areas</li>
    <li>Clean desk policy is enforced</li>
    <li>Sensitive documents are shredded before disposal</li>
    <li>Hardware disposal follows secure data destruction procedures</li>
    <li>Physical access logs are reviewed regularly</li>
    <li>UPS (Uninterruptible Power Supply) protects critical equipment</li>
    <li>Environmental controls (temperature, humidity) are monitored</li>
  </ul>

  <h2>Section 9: Vendor &amp; Third-Party Management</h2>
  <ul class="checklist">
    <li>Third-party vendors with access to systems are identified and documented</li>
    <li>Vendor security assessments are conducted before engagement</li>
    <li>Contracts include security requirements and data protection clauses</li>
    <li>Vendor access is limited to what is strictly necessary</li>
    <li>Vendor access is revoked upon contract termination</li>
    <li>Third-party software is kept updated</li>
    <li>Supply chain risks are assessed and mitigated</li>
  </ul>

  <h2>Section 10: Compliance &amp; Governance</h2>
  <ul class="checklist">
    <li>Information Security Policy is documented and approved by leadership</li>
    <li>Policies are reviewed and updated annually</li>
    <li>Regulatory requirements are identified and mapped to controls</li>
    <li>Security risk assessments are conducted at least annually</li>
    <li>Risk register is maintained and reviewed quarterly</li>
    <li>Security metrics are reported to leadership</li>
    <li>Asset inventory (hardware, software, data) is complete and current</li>
    <li>Change management process includes security review</li>
    <li>Security budget is allocated and reviewed annually</li>
    <li>External security audits or assessments are conducted periodically</li>
  </ul>

  <h2>Scoring Guide</h2>
  <table>
    <tr><th>Score</th><th>Rating</th><th>Recommendation</th></tr>
    <tr><td>80–98</td><td><strong>Excellent</strong></td><td>Maintain and continuously improve</td></tr>
    <tr><td>60–79</td><td><strong>Good</strong></td><td>Address remaining gaps as priority</td></tr>
    <tr><td>40–59</td><td><strong>Fair</strong></td><td>Significant improvements needed — engage professional support</td></tr>
    <tr><td>20–39</td><td><strong>Poor</strong></td><td>Critical security gaps — immediate action required</td></tr>
    <tr><td>0–19</td><td><strong>Critical</strong></td><td>Urgent — contact a cybersecurity firm immediately</td></tr>
  </table>
  `);
}

// ────────────────────────────────────────────────────────────────────
// CONSULTATION GUIDE
// ────────────────────────────────────────────────────────────────────
function consultationGuide(): string {
  return wrapHtml("Consultation Preparation Guide", `
  <div class="highlight-box">
    <p>Thank you for choosing NIFTECH Digital Infrastructure. This guide will help you prepare for your consultation so we can understand your needs clearly and provide the best possible recommendations. Your initial consultation is <strong>completely free</strong> and typically lasts 30–60 minutes.</p>
  </div>

  <h2>What to Expect</h2>
  <p>During your initial consultation session, we will:</p>
  <ol>
    <li>Understand your organization, industry, and current challenges</li>
    <li>Discuss your technology and security goals</li>
    <li>Identify immediate risks or opportunities</li>
    <li>Recommend a tailored approach and next steps</li>
    <li>Provide a preliminary scope and estimate if requested</li>
  </ol>

  <h2>Before Your Consultation — Information to Prepare</h2>

  <h3>About Your Organization</h3>
  <ul class="checklist">
    <li>Organization name, location, and industry</li>
    <li>Number of employees / users</li>
    <li>Brief description of your operations</li>
    <li>Key systems and applications used daily</li>
    <li>Any compliance or regulatory requirements (e.g., data protection laws)</li>
  </ul>

  <h3>About Your Current IT Setup</h3>
  <ul class="checklist">
    <li>Do you have an internal IT team or outsource IT?</li>
    <li>What operating systems do you use? (Windows, macOS, Linux)</li>
    <li>Do you have on-premises servers or cloud infrastructure?</li>
    <li>What cloud services do you use? (AWS, Azure, Google Cloud, Microsoft 365, etc.)</li>
    <li>Do you have a company website? If yes, what platform is it built on?</li>
    <li>How many computers, servers, and network devices do you manage?</li>
    <li>Do employees work remotely? If yes, how do they connect?</li>
  </ul>

  <h3>About Your Security Posture</h3>
  <ul class="checklist">
    <li>Have you experienced a security incident or data breach before?</li>
    <li>Do you have antivirus/endpoint protection on all devices?</li>
    <li>Is Multi-Factor Authentication (MFA) enabled for critical accounts?</li>
    <li>Do you have a firewall configured and monitored?</li>
    <li>Are your systems and software regularly updated/patched?</li>
    <li>Do you have a backup and disaster recovery plan?</li>
    <li>Have employees received cybersecurity awareness training?</li>
    <li>Do you have documented security policies?</li>
  </ul>

  <h3>About Your Goals</h3>
  <ul class="checklist">
    <li>What is your primary concern or reason for reaching out?</li>
    <li>Which services interest you most?
      <ul>
        <li>Cybersecurity Assessment / Audit</li>
        <li>Penetration Testing</li>
        <li>Network Setup / Administration</li>
        <li>Cloud Migration or Setup</li>
        <li>Website or Web Application Development</li>
        <li>Custom Software / Management System</li>
        <li>IT Support / Managed Services</li>
        <li>Security Awareness Training</li>
        <li>Compliance / Policy Development</li>
      </ul>
    </li>
    <li>What is your timeline? (Urgent / Within 1 month / Within 3 months / Planning ahead)</li>
    <li>Do you have a budget range in mind?</li>
  </ul>

  <h2>Questions You May Want to Ask Us</h2>
  <ul>
    <li>How do you approach cybersecurity for organizations in my industry?</li>
    <li>What certifications and qualifications does your team hold?</li>
    <li>Can you provide references or case studies from similar projects?</li>
    <li>What does a typical engagement timeline look like?</li>
    <li>How do you handle ongoing support after project delivery?</li>
    <li>What makes NIFTECH different from other IT firms?</li>
    <li>Do you offer flexible payment plans?</li>
    <li>Can you work with our existing IT team or vendors?</li>
  </ul>

  <h2>What to Bring / Have Ready</h2>
  <ul>
    <li>Any existing network diagrams or system documentation</li>
    <li>Previous security assessment reports (if any)</li>
    <li>Details of any current IT contracts or service agreements</li>
    <li>Access to relevant stakeholders who can answer technical questions</li>
    <li>A list of pain points or challenges you are currently experiencing</li>
  </ul>

  <h2>How to Book Your Consultation</h2>
  <table>
    <tr><th>Method</th><th>Details</th></tr>
    <tr><td><strong>Online</strong></td><td>Visit <a href="https://niftech-website.vercel.app/consultation">niftech-website.vercel.app/consultation</a></td></tr>
    <tr><td><strong>Email</strong></td><td>Send to alhassankoroma54@gmail.com — Subject: "Consultation Request"</td></tr>
    <tr><td><strong>Phone / WhatsApp</strong></td><td>+232 76 646 665</td></tr>
  </table>

  <h2>After Your Consultation</h2>
  <ol>
    <li><strong>Summary Email</strong> — A recap of what was discussed and agreed upon</li>
    <li><strong>Proposal</strong> — Detailed proposal with scope, timeline, deliverables, and pricing (within 3–5 business days)</li>
    <li><strong>Follow-Up</strong> — A call or meeting to answer any questions about the proposal</li>
    <li><strong>Engagement</strong> — Upon approval, we begin work according to the agreed timeline</li>
  </ol>

  <h2>Our Commitment</h2>
  <ul>
    <li><strong>100% Confidentiality</strong> — All information shared during consultation is kept strictly confidential</li>
    <li><strong>No Obligation</strong> — The initial consultation is free with no strings attached</li>
    <li><strong>Honest Advice</strong> — Professional recommendations even if our services are not the right fit</li>
    <li><strong>Clear Communication</strong> — Jargon-free explanations tailored to your level</li>
    <li><strong>Respect</strong> — For your time, budget, and organizational needs</li>
  </ul>
  `);
}

// ── Route handler ─────────────────────────────────────────────────
const documentMap: Record<string, () => string> = {
  "company-profile": companyProfile,
  "service-brochure": serviceBrochure,
  "cybersecurity-checklist": cybersecurityChecklist,
  "consultation-guide": consultationGuide,
};

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  // Strip .pdf extension if present
  const slug = params.slug.replace(/\.pdf$/i, "");
  const generator = documentMap[slug];

  if (!generator) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }

  const html = generator();
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="NIFTECH-${title.replace(/ /g, "-")}.html"`,
    },
  });
}
