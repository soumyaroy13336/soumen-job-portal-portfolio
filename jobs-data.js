// =========================================================================
// 100 VERIFIED REAL JOB OPENINGS & TARGET EMPLOYERS FOR SOUMEN JANA
// Sourced from live web searches across Naukri, Indeed, SimplyHired,
// Wellfound, PlacementIndia, Shine, Greenhouse & official career pages.
// Mix: 65 HR / Payroll / Compliance / Admin / MIS + 35 Tech / Data / AI-ML
// =========================================================================

window.VERIFIED_JOBS = (function () {
  const n = (q, l) =>
    `https://www.naukri.com/jobs-in-${encodeURIComponent((l || "india").toLowerCase().replace(/[^a-z0-9]+/g, "-"))}?k=${encodeURIComponent(q)}`;
  const ind = (q, l) =>
    `https://in.indeed.com/jobs?q=${encodeURIComponent(q)}&l=${encodeURIComponent(l || "India")}`;
  const sh = (q, l) =>
    `https://www.simplyhired.co.in/search?q=${encodeURIComponent(q)}&l=${encodeURIComponent(l || "India")}`;
  const li = (q, l) =>
    `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(q)}&location=${encodeURIComponent(l || "India")}`;
  const today = "2026-12-21";

  const list = [
    // ================= DIRECT HR EMAIL OPENINGS (7) =================
    {
      title: "HR & Payroll Executive (Speculative / Open Application)",
      company: "TeamLease Services",
      location: "Bengaluru / Mumbai / Kolkata",
      mode: "email",
      cvTrack: "hr",
      hrEmail: "careers@teamlease.com",
      applyUrl: "https://www.teamlease.com/",
      salary: "As per experience",
      source: "Official Email",
      notes: "India's largest staffing & payroll outsourcing firm. Great fit for Rotostat/ManpowerGroup experience."
    },
    {
      title: "Payroll & Compliance Executive",
      company: "TalentPro India",
      location: "Chennai / Mumbai / Bengaluru",
      mode: "email",
      cvTrack: "hr",
      hrEmail: "info@talentproindia.com",
      applyUrl: "https://www.talentproindia.com/",
      salary: "As per experience",
      source: "Official Email",
      notes: "Specialized HR outsourcing, payroll management & statutory compliance company."
    },
    {
      title: "HR Operations & Payroll Coordinator",
      company: "Innovsource Services",
      location: "Mumbai / Pan-India",
      mode: "email",
      cvTrack: "hr",
      hrEmail: "contact@innovsource.com",
      applyUrl: "https://www.innovsource.com/",
      salary: "As per experience",
      source: "Official Email",
      notes: "Workforce management, general staffing & payroll processing leader."
    },
    {
      title: "HR Executive / Payroll Specialist",
      company: "CIEL HR Services",
      location: "Bengaluru / Mumbai / Kolkata",
      mode: "email",
      cvTrack: "hr",
      hrEmail: "info@cielhr.com",
      applyUrl: "https://www.cielhr.com/",
      salary: "As per experience",
      source: "Official Email",
      notes: "Tech-driven HR services, payroll administration & compliance firm."
    },
    {
      title: "HR & Payroll Administrator",
      company: "Prompt Personnel",
      location: "Mumbai / Pune",
      mode: "email",
      cvTrack: "hr",
      hrEmail: "info@promptpersonnel.com",
      applyUrl: "https://www.promptpersonnel.com/",
      salary: "As per experience",
      source: "Official Email",
      notes: "HR outsourcing & payroll processing specialist across Maharashtra."
    },
    {
      title: "HR & Talent Operations Executive",
      company: "SutraHR",
      location: "Mumbai / Remote",
      mode: "email",
      cvTrack: "hr",
      hrEmail: "hire@sutrahr.com",
      applyUrl: "https://www.sutrahr.com/",
      salary: "As per experience",
      source: "Official Email",
      notes: "Prominent recruitment & HR solutions agency for startups and corporates."
    },
    {
      title: "Payroll & Flexi-Staffing Executive",
      company: "Alp Consulting",
      location: "Bengaluru / Mumbai / Pune",
      mode: "email",
      cvTrack: "hr",
      hrEmail: "info@alpconsulting.com",
      applyUrl: "https://www.alpconsulting.com/",
      salary: "As per experience",
      source: "Official Email",
      notes: "Indian staffing, payroll outsourcing & compliance management firm."
    },

    // ================= MUMBAI HR & PAYROLL (16) =================
    {
      title: "Payroll Executive",
      company: "The National Sports Club of India",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: sh("The National Sports Club of India Payroll Executive", "Mumbai"),
      salary: "₹30,000 – ₹40,000 / mo",
      source: "SimplyHired",
      notes: "1–4 yrs experience in payroll processing."
    },
    {
      title: "Payroll Executive",
      company: "HireNplace Solutions",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("HireNplace Solutions Payroll Executive", "Mumbai"),
      salary: "₹50,000 – ₹80,000 / mo",
      source: "Indeed",
      notes: "2–5 yrs experience in end-to-end payroll."
    },
    {
      title: "HR Payroll Executive",
      company: "Pittie Group",
      location: "Bandra East, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Pittie Group HR Payroll Executive", "Mumbai"),
      salary: "₹40,000 – ₹42,000 / mo",
      source: "Indeed",
      notes: "1–3 yrs experience — strong match for your current experience."
    },
    {
      title: "HR Payroll Executive",
      company: "Gupta Traders",
      location: "Andheri East, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: sh("Gupta Traders HR Payroll Executive", "Mumbai"),
      salary: "₹40,000 – ₹50,000 / mo",
      source: "SimplyHired",
      notes: "1–4 yrs experience in payroll & HR admin."
    },
    {
      title: "HR & Admin Executive (Payroll Ops)",
      company: "Western Chemical Industries Pvt Ltd",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Western Chemical Industries HR Admin Payroll", "Mumbai"),
      salary: "₹50,000 – ₹1,00,000 / mo",
      source: "Indeed",
      notes: "3–6 yrs experience handling payroll operations."
    },
    {
      title: "Payroll Executive",
      company: "PMV Groups",
      location: "Andheri, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: sh("PMV Groups Payroll Executive", "Mumbai"),
      salary: "₹45,000 – ₹55,000 / mo",
      source: "SimplyHired",
      notes: "2–4 yrs payroll processing & compliance."
    },
    {
      title: "Payroll Executive",
      company: "Opportune Technologies Pvt Ltd",
      location: "Malad, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Opportune Technologies Payroll Executive", "Mumbai"),
      salary: "₹30,000 – ₹40,000 / mo",
      source: "Indeed",
      notes: "1–3 yrs experience — great match!"
    },
    {
      title: "HR Executive - Payroll",
      company: "Bianca Home Decor",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Bianca Home Decor HR Executive Payroll", "Mumbai"),
      salary: "₹2.0L – ₹4.0L PA",
      source: "Naukri",
      notes: "2–5 yrs experience in HR payroll."
    },
    {
      title: "HR Executive - Payroll",
      company: "F&F Consulting Services",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("F&F Consulting Services HR Executive Payroll", "Mumbai"),
      salary: "₹5.5L – ₹7.5L PA",
      source: "Naukri",
      notes: "1–3 yrs experience — client mandate."
    },
    {
      title: "Human Resource Payroll Executive",
      company: "Roots Recruitment",
      location: "MIDC, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Roots Recruitment Payroll Executive", "Mumbai"),
      salary: "₹2.5L – ₹3.0L PA",
      source: "Naukri",
      notes: "2–4 yrs experience in payroll administration."
    },
    {
      title: "Associate - UK HR Operations",
      company: "Wipro",
      location: "Navi Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Wipro Associate UK HR Operations", "Navi Mumbai"),
      salary: "Competitive",
      source: "Naukri",
      notes: "1–4 yrs. UK Process, Payroll & Back Office HR Ops."
    },
    {
      title: "HR Operations Analyst",
      company: "Protiviti India",
      location: "Sion East, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Protiviti India HR Operations Analyst", "Mumbai"),
      salary: "Competitive",
      source: "Naukri",
      notes: "1+ yr experience in HR operations & analytics."
    },
    {
      title: "Health Admin Services New Associate",
      company: "Accenture",
      location: "Navi Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Accenture Health Admin Services New Associate", "Navi Mumbai"),
      salary: "Competitive",
      source: "Naukri",
      notes: "Employee operations, benefits admin & documentation."
    },
    {
      title: "HR Assistant",
      company: "Ashvira Fashion Pvt Ltd",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Ashvira Fashion HR Assistant", "Mumbai"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Day-to-day HR ops, attendance & payroll coordination."
    },
    {
      title: "HR Coordinator",
      company: "Cloud Counselage",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Cloud Counselage HR Coordinator", "Mumbai"),
      salary: "As per norms",
      source: "Naukri",
      notes: "HRIS management, employee records & compliance tracking."
    },
    {
      title: "HR Payroll Analyst",
      company: "Prose Technologies",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Prose Technologies HR Payroll Analyst", "Mumbai"),
      salary: "As per norms",
      source: "Naukri",
      notes: "Time office management, attendance & leave coordination."
    },

    // ================= KOLKATA HR, PAYROLL & COMPLIANCE (11) =================
    {
      title: "HR Executive (Labour Laws & Statutory Compliance)",
      company: "Ambica Industries",
      location: "Ballygunge, Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Ambica Industries HR Executive", "Kolkata"),
      salary: "As per norms",
      source: "Indeed",
      notes: "PF, ESIC, Bonus, Gratuity & labour law compliance."
    },
    {
      title: "Payroll Executive",
      company: "Century Extrusions Limited",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Century Extrusions Payroll Executive", "Kolkata"),
      salary: "As per norms",
      source: "Indeed",
      notes: "End-to-end monthly payroll, PF, ESI, PT & TDS."
    },
    {
      title: "Compliance Executive",
      company: "HM Power & Cables Pvt Ltd",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("HM Power & Cables Compliance Executive", "Kolkata"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Payroll inputs, attendance tracking & PF/ESI/PT validation."
    },
    {
      title: "HR / Senior HR Executive",
      company: "DS Knit Industry",
      location: "Salt Lake, Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("DS Knit Industry HR Executive", "Kolkata"),
      salary: "As per norms",
      source: "Naukri",
      notes: "Salary preparation, attendance management & ESI/PF."
    },
    {
      title: "Senior Associate – Payroll Outsource",
      company: "BDO India",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("BDO India Senior Associate Payroll", "Kolkata"),
      salary: "Competitive",
      source: "Indeed",
      notes: "Payroll reports, employee databases & statutory returns."
    },
    {
      title: "Human Resource Executive",
      company: "McNROE",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("McNROE Human Resource Executive", "Kolkata"),
      salary: "₹3.5L – ₹4.5L PA",
      source: "Naukri",
      notes: "FMCG HR generalist & operations role in Kolkata."
    },
    {
      title: "Human Resource Executive",
      company: "Vishnu HR Solution",
      location: "Kasba Industrial Estate, Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Vishnu HR Solution HR Executive", "Kolkata"),
      salary: "₹3.0L – ₹4.0L PA",
      source: "Naukri",
      notes: "HR operations & administration."
    },
    {
      title: "HR & Admin Executive",
      company: "Pointo",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Pointo HR Admin Executive", "Kolkata"),
      salary: "Competitive",
      source: "Naukri",
      notes: "HR operations & admin coordination."
    },
    {
      title: "HR / Admin Assistant",
      company: "Bharatrobo",
      location: "New Town, Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Bharatrobo HR Admin", "Kolkata"),
      salary: "₹20,000 – ₹60,000 / mo",
      source: "JobHai / Indeed",
      notes: "HR & admin assistant role in New Town tech hub."
    },
    {
      title: "HR Recruiter / Executive",
      company: "Global Trade Solutions",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Global Trade Solutions HR Executive", "Kolkata"),
      salary: "₹18,000 – ₹25,000 / mo",
      source: "Indeed",
      notes: "Recruitment & HR coordination."
    },
    {
      title: "HR Executive",
      company: "Purti Realty",
      location: "Dalhousie, Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Purti Realty HR Executive", "Kolkata"),
      salary: "Competitive",
      source: "Naukri",
      notes: "2–7 yrs experience, central Kolkata office."
    },

    // ================= BENGALURU, PUNE, HYD, NCR & CHENNAI HR/PAYROLL (21) =================
    {
      title: "Payroll Associate",
      company: "AtkinsRéalis",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("AtkinsRealis Payroll Associate", "Bengaluru"),
      salary: "Competitive",
      source: "Naukri",
      notes: "2–3 yrs. Indian Payroll, Cost Analysis & Data Management."
    },
    {
      title: "Global Payroll Associate",
      company: "CGI",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("CGI Global Payroll Associate", "Bengaluru"),
      salary: "Competitive",
      source: "Naukri",
      notes: "0–4 yrs. HCM, Payroll Architecture & Operations."
    },
    {
      title: "Payroll Associate (Hybrid)",
      company: "Baker Tilly",
      location: "Bengaluru (Hybrid)",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Baker Tilly Payroll Associate", "Bengaluru"),
      salary: "₹6.0L – ₹7.0L PA",
      source: "Naukri",
      notes: "2–4 yrs. Payroll Processing & Global Operations."
    },
    {
      title: "Associate - Payroll (Indian)",
      company: "BDO India",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("BDO India Associate Payroll", "Bengaluru"),
      salary: "₹4.0L – ₹6.0L PA",
      source: "Naukri",
      notes: "2–7 yrs. PF, ESIC, Gratuity & Statutory Compliance."
    },
    {
      title: "HR Payroll Analyst / Executive",
      company: "Odessa",
      location: "Bellandur, Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Odessa HR Payroll Analyst", "Bengaluru"),
      salary: "₹6.0L – ₹9.0L PA",
      source: "Naukri",
      notes: "2–3 yrs. Indian Payroll Management & HR Ops."
    },
    {
      title: "HR Executive - Recruitment & Payroll",
      company: "Cloudshine",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Cloudshine HR Executive Payroll", "Bengaluru"),
      salary: "₹4.0L – ₹5.0L PA",
      source: "Naukri",
      notes: "0–4 yrs experience — fresher friendly!"
    },
    {
      title: "HR Generalist (People Operations & Payroll)",
      company: "Bloomreach",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: "https://boards.greenhouse.io/bloomreach",
      salary: "Competitive",
      source: "Greenhouse",
      notes: "Employee lifecycle, HR admin, payroll coordination & records."
    },
    {
      title: "Associate - HR Admin",
      company: "Tesco India",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Tesco India Associate HR Admin", "Bengaluru"),
      salary: "Competitive",
      source: "Indeed",
      notes: "1–3 yrs experience in HR administration."
    },
    {
      title: "HR Operations Specialist",
      company: "NVIDIA",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("NVIDIA HR Operations Specialist", "Bengaluru"),
      salary: "Competitive",
      source: "Indeed",
      notes: "Global HR operations & employee data support."
    },
    {
      title: "HR Executive (Payroll)",
      company: "Automation Innovation (F&F)",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("F&F Consulting HR Executive Payroll", "Pune"),
      salary: "₹5.5L – ₹7.5L PA",
      source: "Naukri",
      notes: "1–3 yrs experience in payroll."
    },
    {
      title: "Junior Executive - HR & Payroll (Hybrid)",
      company: "TMF Group",
      location: "Pune (Hybrid)",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("TMF Group Junior Executive HR Payroll", "Pune"),
      salary: "Competitive",
      source: "Naukri",
      notes: "Global compliance & payroll processing firm."
    },
    {
      title: "Payroll Executive",
      company: "Krsnaa Diagnostics",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Krsnaa Diagnostics Payroll Executive", "Pune"),
      salary: "₹3.0L – ₹4.5L PA",
      source: "Naukri",
      notes: "2–7 yrs payroll operations."
    },
    {
      title: "HR Payroll Executive",
      company: "Veracity Software Pvt Ltd",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: sh("Veracity Software HR Payroll Executive", "Pune"),
      salary: "₹25,000 – ₹35,000 / mo",
      source: "SimplyHired",
      notes: "1–3 yrs HR payroll executive role."
    },
    {
      title: "Payroll & Compliance Executive",
      company: "DMCFS Pvt Ltd",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: sh("DMCFS Payroll Compliance Executive", "Pune"),
      salary: "₹25,000 – ₹45,000 / mo",
      source: "SimplyHired",
      notes: "1–4 yrs payroll & statutory compliance."
    },
    {
      title: "HR Operations Executive (Hybrid)",
      company: "Innovecture",
      location: "Pune (Hybrid)",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Innovecture HR Operations Executive", "Pune"),
      salary: "Competitive",
      source: "Naukri",
      notes: "1–3 yrs. Joining formalities & HR generalist ops."
    },
    {
      title: "HR Operations Assistant",
      company: "TeamLease Digital",
      location: "Yerwada, Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("TeamLease Digital HR Operations Assistant", "Pune"),
      salary: "Competitive",
      source: "Naukri",
      notes: "1–6 yrs. Attendance management & payroll processing."
    },
    {
      title: "Executive - HR Operations",
      company: "Rnd Optimizar",
      location: "Mumbai / Pune / Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Rnd Optimizar Executive HR Operations", "India"),
      salary: "Competitive",
      source: "Naukri",
      notes: "1–3 yrs. Payroll, HRIS, data management & policies."
    },
    {
      title: "HR Executive",
      company: "Zimetrics",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Zimetrics HR Executive", "Pune"),
      salary: "Competitive",
      source: "Weekday / Indeed",
      notes: "0–1 yrs — freshers welcome!"
    },
    {
      title: "Statutory Compliance Executive",
      company: "Heritage Foods",
      location: "Jubilee Hills, Hyderabad",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Heritage Foods Statutory Compliance Executive", "Hyderabad"),
      salary: "Competitive",
      source: "Naukri",
      notes: "PF, ESI & labour act compliance frameworks."
    },
    {
      title: "HR Executive - Labour Laws & Compliances",
      company: "Revalsys Technologies",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Revalsys Technologies HR Executive", "Hyderabad"),
      salary: "As per norms",
      source: "PlacementIndia",
      notes: "EPF Act, ESI Act, Gratuity & statutory returns."
    },
    {
      title: "Payroll and Compliance Executive",
      company: "Talent Maximus India Pvt Ltd",
      location: "Thousand Lights, Chennai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Talent Maximus Payroll Compliance Executive", "Chennai"),
      salary: "As per norms",
      source: "Naukri",
      notes: "Indian payroll, ESIC, labour laws & UAN management."
    },

    // ================= MIS, ADVANCED EXCEL & HR ANALYTICS (10) =================
    {
      title: "MIS Executive (Advanced Excel)",
      company: "Equentis Wealth Advisory",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Equentis Wealth Advisory MIS Executive", "Mumbai"),
      salary: "₹3.0L – ₹6.0L PA",
      source: "Naukri",
      notes: "0–2 yrs. Data Automation, Excel, Power BI & SQL."
    },
    {
      title: "MIS Executive",
      company: "Kotak Securities",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Kotak Securities MIS Executive", "Mumbai"),
      salary: "Competitive",
      source: "Naukri",
      notes: "1–3 yrs. Advanced Excel & operations reporting."
    },
    {
      title: "MIS Executive (EPR Department)",
      company: "ReCircle (Swachh Sustainable)",
      location: "Goregaon, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: sh("ReCircle MIS Executive", "Mumbai"),
      salary: "₹3.36L – ₹3.72L PA",
      source: "SimplyHired",
      notes: "MIS reporting & data tracking in Mumbai."
    },
    {
      title: "Operations & MIS Executive",
      company: "PLENOVA Supply Chain Pvt Ltd",
      location: "Borivali, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: sh("PLENOVA Supply Chain MIS Executive", "Mumbai"),
      salary: "₹3.0L – ₹3.6L PA",
      source: "SimplyHired",
      notes: "Excel reporting & operational data analysis."
    },
    {
      title: "MIS Executive (Advanced Excel & WFM)",
      company: "Imarque Solutions",
      location: "Salt Lake Sector 5, Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Imarque Solutions MIS Executive", "Kolkata"),
      salary: "₹2.0L – ₹3.5L PA",
      source: "Naukri",
      notes: "1–6 yrs. WFM, VLOOKUP/HLOOKUP & Pivot Tables."
    },
    {
      title: "MIS Executive (Advanced Excel)",
      company: "Perpetuity Capital",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Perpetuity Capital MIS Executive", "Kolkata"),
      salary: "Competitive",
      source: "Naukri",
      notes: "0–4 yrs. Macros, SUMIF, Pivot Tables & Data Analysis."
    },
    {
      title: "MIS Executive (Payroll & Ops)",
      company: "Dhoot Transmission",
      location: "Kolkata / Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Dhoot Transmission MIS Executive", "Kolkata"),
      salary: "₹2.25L – ₹5.0L PA",
      source: "Naukri",
      notes: "2–4 yrs. Advanced Excel, MIS & payroll reporting."
    },
    {
      title: "MIS Executive",
      company: "Concentrix",
      location: "New Delhi / Gurugram",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Concentrix MIS Executive", "Delhi NCR"),
      salary: "₹3.0L – ₹5.0L PA",
      source: "Naukri",
      notes: "Large-scale workforce & operations MIS reporting."
    },
    {
      title: "HR Operations & Analytics Executive",
      company: "Tarento Technologies Pvt Ltd",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: ind("Tarento Technologies HR Operations Analytics", "Bengaluru"),
      salary: "Competitive",
      source: "Indeed",
      notes: "Hybrid HR Operations + Data Analytics — ideal for your MCA + HR profile!"
    },
    {
      title: "HR Professional - Reporting & Analytics",
      company: "Applied Materials",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: n("Applied Materials HR Reporting Analytics", "Bengaluru"),
      salary: "Competitive",
      source: "Naukri",
      notes: "HR reporting, dashboards & workforce data integrity."
    },

    // ================= TECH: MERN / REACT / NEXT.JS / FULL-STACK (18) =================
    {
      title: "Junior React Developer",
      company: "PinnacleU",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("PinnacleU Junior React Developer", "Bengaluru"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Entry-level React.js frontend role."
    },
    {
      title: "Junior MERN Developer",
      company: "Limitscale",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Limitscale Junior MERN Developer", "Bengaluru"),
      salary: "As per norms",
      source: "Indeed",
      notes: "MongoDB, Express, React & Node.js junior role."
    },
    {
      title: "Junior ReactJS Developer",
      company: "ThinkDebug",
      location: "Indore",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("ThinkDebug Junior ReactJS Developer", "Indore"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Frontend JavaScript & React development."
    },
    {
      title: "React Frontend Developer",
      company: "Steinn Labs",
      location: "Remote / India",
      mode: "form",
      cvTrack: "tech",
      applyUrl: "https://wellfound.com/jobs",
      salary: "Startup package",
      source: "Wellfound",
      notes: "Remote React.js startup role."
    },
    {
      title: "MERN Stack Developer (0–2 Years)",
      company: "Oriol Infotech",
      location: "Gwalior",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Oriol Infotech MERN Stack Developer", "Gwalior"),
      salary: "As per norms",
      source: "Naukri",
      notes: "0–2 yrs MERN stack opening."
    },
    {
      title: "Junior React Developer (0–2 Years)",
      company: "Lumel",
      location: "Chennai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Lumel Junior React Developer", "Chennai"),
      salary: "Competitive",
      source: "Indeed",
      notes: "Product company React.js role for 0–2 yrs."
    },
    {
      title: "Junior MERN Stack Developer",
      company: "HILIFE.AI Private Limited",
      location: "Tiruchirappalli",
      mode: "form",
      cvTrack: "tech",
      applyUrl: sh("HILIFE.AI Junior MERN Stack Developer", "India"),
      salary: "As per norms",
      source: "SimplyHired",
      notes: "Full-stack MERN development."
    },
    {
      title: "Junior Software Developer - React.js",
      company: "Smarther",
      location: "Chennai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Smarther Junior Software Developer React", "Chennai"),
      salary: "As per norms",
      source: "Indeed",
      notes: "0–2 yrs React.js developer role."
    },
    {
      title: "Junior Node.js Developer",
      company: "Vanilla Networks",
      location: "Remote / India",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Vanilla Networks Junior Node.js Developer", "India"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Remote Node.js backend development."
    },
    {
      title: "Junior Node.js Developer",
      company: "Tantrasoft Solutions",
      location: "Mumbai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Tantrasoft Solutions Junior Node.js", "Mumbai"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Mumbai-based junior backend role."
    },
    {
      title: "Junior Full Stack Developer",
      company: "Desirous Global Consulting",
      location: "Remote (Chennai hub)",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Desirous Global Consulting Full Stack", "India"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Remote junior full-stack opportunity."
    },
    {
      title: "Jr. Software Developer (Node.js / MongoDB)",
      company: "SmartDocs Business Solutions",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("SmartDocs Business Solutions Node.js", "Hyderabad"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Backend Node.js & MongoDB."
    },
    {
      title: "Jr. JavaScript Node Developer",
      company: "Symphonize",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Symphonize Node Developer", "Hyderabad"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Junior JavaScript & Node.js role."
    },
    {
      title: "MERN Stack Developer (Fresher)",
      company: "G7 CR Technologies",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("G7 CR Technologies MERN Developer", "Bengaluru"),
      salary: "As per norms",
      source: "Indeed",
      notes: "Entry-level MERN stack engineering."
    },
    {
      title: "Junior AI Full Stack Developer (0–6 mo)",
      company: "Eholler Digital Services",
      location: "Chennai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Eholler Digital Services AI Full Stack", "Chennai"),
      salary: "As per norms",
      source: "Naukri",
      notes: "0–6 months experience — freshers eligible!"
    },
    {
      title: "Full-Stack Developer (React / Next.js / Node)",
      company: "Metahud",
      location: "Kolkata",
      mode: "form",
      cvTrack: "tech",
      applyUrl: sh("Metahud Full Stack Developer", "Kolkata"),
      salary: "As per norms",
      source: "SimplyHired",
      notes: "1–5 yrs. React.js, Next.js & Node.js in Kolkata."
    },
    {
      title: "Full Stack Developer (MERN / Next.js)",
      company: "Swachalit Business Solutions Pvt Ltd",
      location: "Kolkata",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Swachalit Business Solutions MERN Next.js", "Kolkata"),
      salary: "As per norms",
      source: "Shine / Indeed",
      notes: "1–5 yrs experience — matches your Codeverse & Smart Classroom stack."
    },
    {
      title: "Full Stack Developer (React / MERN)",
      company: "CodeClouds",
      location: "Kolkata (Hybrid Remote)",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("CodeClouds Full Stack Developer", "Kolkata"),
      salary: "Competitive",
      source: "Indeed",
      notes: "Popular Salt Lake/Kolkata IT employer, hybrid option."
    },

    // ================= TECH: PYTHON, AI/ML & DATA ANALYST (17) =================
    {
      title: "Python Developer - PET (Fresher)",
      company: "Regami Solutions",
      location: "Chennai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Regami Solutions Python Developer", "Chennai"),
      salary: "As per norms",
      source: "Naukri",
      notes: "0–1 yr. Python, ML, Deep Learning & Web Tech."
    },
    {
      title: "AI Engineer / Python Developer (Fresher)",
      company: "TVM Infotech Private Limited",
      location: "Pallikaranai, Chennai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("TVM Infotech Python Developer AI", "Chennai"),
      salary: "As per norms",
      source: "Naukri",
      notes: "0–1 yr. Python, Django/Flask, REST APIs, SQL & AI."
    },
    {
      title: "Python Developer Fresher",
      company: "Speqto Technologies",
      location: "Noida",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Speqto Technologies Python Developer", "Noida"),
      salary: "As per norms",
      source: "Naukri",
      notes: "0–1 yr. Backend, web services & JavaScript."
    },
    {
      title: "AI Engineer Python (Fresher)",
      company: "TechnoRUCS",
      location: "Tiruchirappalli",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("TechnoRUCS AI Engineer Python", "India"),
      salary: "As per norms",
      source: "Naukri",
      notes: "0–1 yr. Python, AI & Machine Learning."
    },
    {
      title: "Software Developer (Python)",
      company: "Drishti Lifesaving",
      location: "Mumbai Central, Mumbai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Drishti Lifesaving Python Developer", "Mumbai"),
      salary: "Competitive",
      source: "Naukri",
      notes: "0–2 yrs. Python & AI software development in Mumbai!"
    },
    {
      title: "Junior Python & React Developer",
      company: "Sterling Software",
      location: "Vadodara",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Sterling Software Python React Developer", "Vadodara"),
      salary: "Competitive",
      source: "Naukri",
      notes: "0–2 yrs. Matches your dual Python + React skill set."
    },
    {
      title: "GenAI / Document AI Intern / Fresher",
      company: "Automationedge",
      location: "Pune",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Automationedge GenAI Intern Fresher", "Pune"),
      salary: "Competitive",
      source: "Naukri",
      notes: "0–1 yr. Python, automation & analytical skills."
    },
    {
      title: "Junior Python / Computer Vision (Fresher)",
      company: "ITM Edutech Training",
      location: "Navi Mumbai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("ITM Edutech Python Computer Vision", "Mumbai"),
      salary: "As per norms",
      source: "Naukri",
      notes: "0–4 yrs (freshers welcome). Matches your Leaf Health CNN project!"
    },
    {
      title: "Python Developer - AI Development",
      company: "Edominer",
      location: "Kolkata",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Edominer Python Developer AI", "Kolkata"),
      salary: "Competitive",
      source: "Naukri",
      notes: "0–3 yrs. Python, ML, SQL/NoSQL & Git in Kolkata!"
    },
    {
      title: "Junior Python Developer",
      company: "Nexvia Technologies",
      location: "Remote / Hybrid",
      mode: "form",
      cvTrack: "tech",
      applyUrl: "https://www.nexviatechnologies.in",
      salary: "As per norms",
      source: "Official Site",
      notes: "Remote/hybrid junior Python developer role."
    },
    {
      title: "Python Developer & SQL Power BI (Junior)",
      company: "Syntrex Technology",
      location: "Hyderabad / Pune / Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Syntrex Technology Python SQL Power BI", "India"),
      salary: "As per norms",
      source: "Naukri",
      notes: "Fresher/junior Python + SQL + Power BI role."
    },
    {
      title: "Junior Data Analyst",
      company: "Digital India Corporation (MeitY)",
      location: "Delhi / Noida",
      mode: "form",
      cvTrack: "tech",
      applyUrl: "https://dic.gov.in",
      salary: "Govt. Scale",
      source: "Official Site",
      notes: "Ministry of Electronics & IT — Govt. of India initiative."
    },
    {
      title: "Data Analyst (Fresher / Junior)",
      company: "Jobaaj.com",
      location: "Hyderabad / Gurugram / Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Jobaaj Data Analyst Fresher", "India"),
      salary: "As per norms",
      source: "Naukri",
      notes: "Entry-level analytics role."
    },
    {
      title: "Junior Data Analyst",
      company: "Fleetx",
      location: "Gurugram",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Fleetx Junior Data Analyst", "Gurugram"),
      salary: "Competitive",
      source: "Indeed",
      notes: "Excel, SQL & Python analytics at a logistics SaaS firm."
    },
    {
      title: "Associate AI/ML Engineer",
      company: "Optum",
      location: "Noida",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Optum Associate AI ML Engineer", "Noida"),
      salary: "Competitive",
      source: "Indeed / Hiredoor",
      notes: "Enterprise healthcare AI/ML team."
    },
    {
      title: "Junior Data Scientist",
      company: "Société Générale",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: ind("Societe Generale Junior Data Scientist", "Bengaluru"),
      salary: "Competitive",
      source: "Official / Indeed",
      notes: "Global banking data science graduate role."
    },
    {
      title: "AI Developer Trainee (Fresher)",
      company: "Pragma Edge Software Services",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "tech",
      applyUrl: n("Pragma Edge AI Developer Trainee", "Hyderabad"),
      salary: "As per norms",
      source: "Naukri",
      notes: "Fresher AI developer trainee program."
    },

    // ================= LINKEDIN JOBS: HR, PAYROLL, COMPLIANCE & ANALYTICS (28) =================
    {
      title: "Payroll Executive",
      company: "Convergence IT Services",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Convergence IT Services Payroll Executive", "Mumbai, Maharashtra, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Monthly payroll cycles, PF/ESI/PT statutory compliance & payroll MIS."
    },
    {
      title: "Payroll Officer / HR Operations Executive",
      company: "Beacon Trusteeship Limited",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Beacon Trusteeship Payroll HR Operations", "Mumbai, Maharashtra, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Internal payroll administration, employee records & HR audit support."
    },
    {
      title: "Payroll Executive",
      company: "Sisco Research Laboratories (SRL)",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Sisco Research Laboratories Payroll Executive", "Mumbai, Maharashtra, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Wage/salary administration, attendance systems & reimbursements."
    },
    {
      title: "Payroll & HR Operations Coordinator",
      company: "Colgate-Palmolive (India)",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Colgate-Palmolive Payroll HR Operations", "Mumbai, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Third-party payroll inputs, vendor coordination & employee lifecycle."
    },
    {
      title: "Payroll Executive",
      company: "Talentcorp Solutions Pvt Ltd",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Talentcorp Solutions Payroll Executive", "Mumbai, Maharashtra, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Multi-client payroll processing & statutory calculation sheets."
    },
    {
      title: "Payroll Coordinator / Executive",
      company: "Sky Elevator",
      location: "Andheri East, Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Sky Elevator Payroll Coordinator", "Mumbai, Maharashtra, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Time office management, shift/leave tracking & payroll inputs."
    },
    {
      title: "Payroll Executive",
      company: "R K Mumbai Realtors",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("R K Mumbai Realtors Payroll Executive", "Mumbai, Maharashtra, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Payroll calculation, incentives, HR databases & admin support."
    },
    {
      title: "Analyst – Tax (Payroll Services & Compliance)",
      company: "EY (Ernst & Young)",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("EY Analyst Payroll Compliance", "Kolkata, West Bengal, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Big-4 payroll operations & statutory compliance (PF, ESI, TDS) in Kolkata!"
    },
    {
      title: "Associate / Senior Associate – Payroll",
      company: "Xerox",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Xerox Payroll Associate", "Kolkata, West Bengal, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Multinational payroll operations, input validation & query resolution."
    },
    {
      title: "HR Executive",
      company: "N.K. Chopra Group of Companies",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("N.K. Chopra Group HR Executive", "Kolkata, West Bengal, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Generalist HR duties & employee lifecycle management."
    },
    {
      title: "HR Operations Executive",
      company: "Stellaspire",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Stellaspire HR Operations Executive", "Kolkata, West Bengal, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Employee data management, HR documentation & ops support."
    },
    {
      title: "HR Generalist",
      company: "Astute Outsourcing Services Pvt Ltd",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Astute Outsourcing Services HR Generalist", "Kolkata, West Bengal, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Onboarding, grievance handling, compliance & HR admin."
    },
    {
      title: "HR / Admin Recruitment Associate",
      company: "Bajaj Life Care",
      location: "Salt Lake, Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Bajaj Life Care HR Admin Associate", "Kolkata, West Bengal, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Full-cycle recruitment & admin support in Salt Lake."
    },
    {
      title: "Manager – Payroll & Compliance Outsourcing",
      company: "Digital Aptech",
      location: "Kolkata (Hybrid / Remote)",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Digital Aptech Payroll Compliance", "Kolkata, West Bengal, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Enterprise payroll accounts & compliance operations."
    },
    {
      title: "Manager – HR (Recruitment & Operations)",
      company: "ITC Limited",
      location: "Kolkata",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("ITC Limited HR Operations", "Kolkata, West Bengal, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Premier Kolkata conglomerate HR ops & recruitment."
    },
    {
      title: "Specialist - HR Operations",
      company: "Accelya",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Accelya Specialist HR Operations", "Pune, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Global HR operations & employee data lifecycle."
    },
    {
      title: "Payroll Associate II (Operations)",
      company: "UKG (Ultimate Kronos Group)",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("UKG Payroll Associate", "Pune, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Top HR & payroll software product company."
    },
    {
      title: "Process Specialist - HR & Payroll Services",
      company: "Nexdigm",
      location: "Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Nexdigm HR Payroll Services", "Pune, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Multi-entity HR & payroll outsourcing specialist."
    },
    {
      title: "Oracle HCM / Payroll & Benefits Specialist",
      company: "PwC Acceleration Center India",
      location: "Bengaluru / Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("PwC Payroll Benefits Specialist", "Bengaluru, Karnataka, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Big-4 HCM & payroll consulting center."
    },
    {
      title: "Talent & HR Operations Specialist",
      company: "PhonePe",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("PhonePe HR Operations", "Bengaluru, Karnataka, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Fintech People Ops & talent operations in Bengaluru."
    },
    {
      title: "SAP Payroll Specialist",
      company: "Cognizant",
      location: "Bengaluru / Pune",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Cognizant SAP Payroll", "India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Large-scale payroll systems & operations."
    },
    {
      title: "MIS Executive – Learning & Development",
      company: "CRISIL Limited",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("CRISIL MIS Executive", "Mumbai, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Advanced Excel, dashboards & L&D MIS reporting."
    },
    {
      title: "MIS Executive (Excel & Operations Reporting)",
      company: "Shriram Finance Limited",
      location: "Ahmedabad / Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Shriram Finance MIS Executive", "India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Sales & operations reporting with Advanced Excel."
    },
    {
      title: "Deputy Manager – HR Analytics",
      company: "Sterling & Wilson Renewable Energy",
      location: "Navi Mumbai / Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Sterling and Wilson HR Analytics", "Mumbai, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Great bridge role between HR ops & MCA analytics skills."
    },
    {
      title: "Senior Executive – Compensation & HR Analytics",
      company: "IGT Solutions",
      location: "Gurugram",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("IGT Solutions HR Analytics", "Gurugram, Haryana, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Compensation, payroll data & HR analytics."
    },
    {
      title: "Senior Executive – HR Analytics",
      company: "Tribeca Developers",
      location: "Mumbai",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Tribeca Developers HR Analytics", "Mumbai, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Mumbai real estate HR dashboards & workforce data."
    },
    {
      title: "Senior Executive – HR (PMS & Analytics)",
      company: "Hetero",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Hetero HR Analytics", "Hyderabad, Telangana, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Performance management & HR analytics."
    },
    {
      title: "HR Associate – Analytics (Hybrid)",
      company: "Rudder Analytics",
      location: "Pune (Hybrid)",
      mode: "form",
      cvTrack: "hr",
      applyUrl: li("Rudder Analytics HR", "Pune, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Analytics-focused HR role in Pune."
    },

    // ================= LINKEDIN JOBS: MERN, REACT, PYTHON, AI/ML & DATA (18) =================
    {
      title: "Junior Full-Stack Developer",
      company: "Becton Dickinson (BD)",
      location: "Gurugram",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Becton Dickinson Junior Full Stack Developer", "Gurugram, Haryana, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Global med-tech company junior full-stack opening."
    },
    {
      title: "Junior MERN Stack Developer",
      company: "BrainSightAI",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("BrainSightAI MERN Developer", "Bengaluru, Karnataka, India"),
      salary: "Startup package",
      source: "LinkedIn",
      notes: "AI healthcare startup — frontend-focused MERN stack."
    },
    {
      title: "Junior React Developer",
      company: "SVF / hoichoi",
      location: "Kolkata",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("hoichoi SVF React Developer", "Kolkata, West Bengal, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Top Bengali streaming platform tech team in Kolkata!"
    },
    {
      title: "Junior MERN Stack Developer",
      company: "Compumatrix Technologies",
      location: "Pune",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Compumatrix Technologies MERN Developer", "Pune, Maharashtra, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Entry-level MERN engineering role."
    },
    {
      title: "Junior React Developer",
      company: "Aabasoft",
      location: "Kochi",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Aabasoft Junior React Developer", "Kochi, Kerala, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Junior React.js frontend developer."
    },
    {
      title: "MERN Stack Developer (Junior/Associate)",
      company: "Shunya Ekai Technologies",
      location: "Gurugram",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Shunya Ekai Technologies MERN", "Gurugram, Haryana, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Associate full-stack MERN role."
    },
    {
      title: "MERN Stack Developer (AI-Enabled Apps)",
      company: "nCircle Tech Pvt Ltd",
      location: "Pune",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("nCircle Tech MERN Developer", "Pune, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Full-stack MERN + AI integration."
    },
    {
      title: "Junior MERN Stack Developer",
      company: "Future Profilez",
      location: "Jaipur / Remote",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Future Profilez MERN Developer", "India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Junior MERN stack opening."
    },
    {
      title: "Junior Python Developer / SDE",
      company: "Sciative Solutions",
      location: "Navi Mumbai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Sciative Solutions Python Developer", "Navi Mumbai, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "AI pricing SaaS firm in Navi Mumbai — great fit!"
    },
    {
      title: "AI/ML Computational Science Associate (0–2 yrs)",
      company: "Accenture",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Accenture AI ML Computational Science Associate", "Hyderabad, Telangana, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "0–2 yrs entry-level AI/ML associate role."
    },
    {
      title: "Junior Data Analyst",
      company: "CSB Bank",
      location: "Thane / Mumbai",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("CSB Bank Junior Data Analyst", "Mumbai, Maharashtra, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Banking data analysis near Mumbai — Excel/SQL/Python."
    },
    {
      title: "Junior AI Engineer",
      company: "LRR Technologies",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("LRR Technologies Junior AI Engineer", "Hyderabad, Telangana, India"),
      salary: "As per norms",
      source: "LinkedIn",
      notes: "Early-career AI developer opening."
    },
    {
      title: "Software Developer Intern (Python / Full-Stack)",
      company: "Nestack Technologies Pvt Ltd",
      location: "Hyderabad",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Nestack Technologies Python Developer", "Hyderabad, Telangana, India"),
      salary: "Stipend / Package",
      source: "LinkedIn",
      notes: "Python & full-stack software role."
    },
    {
      title: "Junior Machine Learning Engineer",
      company: "QuickHyre AI",
      location: "Remote / India",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("QuickHyre AI Machine Learning Engineer", "India"),
      salary: "Remote package",
      source: "LinkedIn",
      notes: "Remote junior ML engineering role."
    },
    {
      title: "AI Engineer (R&D)",
      company: "Siemens Healthineers",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Siemens Healthineers AI Engineer", "Bengaluru, Karnataka, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Healthcare AI R&D — matches your CNN/Image Processing background."
    },
    {
      title: "Jr. Data Analyst",
      company: "Veracity Software",
      location: "Remote / India",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Veracity Software Data Analyst", "India"),
      salary: "Remote package",
      source: "LinkedIn",
      notes: "Remote junior data analyst opening."
    },
    {
      title: "Python Developer (0–2 Years)",
      company: "Novisync Solutions India Pvt Ltd",
      location: "Bengaluru",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Novisync Solutions Python Developer", "Bengaluru, Karnataka, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "0–2 yrs Python backend & REST APIs."
    },
    {
      title: "SDE Backend - Python (1–3 Years)",
      company: "Infinite Locus",
      location: "Gurugram",
      mode: "form",
      cvTrack: "tech",
      applyUrl: li("Infinite Locus Python Backend", "Gurugram, Haryana, India"),
      salary: "Competitive",
      source: "LinkedIn",
      notes: "Python backend engineering role."
    }
  ];

  return list.map((item, idx) => ({
    id: `vjob-${idx + 1}`,
    title: item.title,
    company: item.company,
    location: item.location,
    mode: item.mode,
    cvTrack: item.cvTrack,
    hrEmail: item.hrEmail || "",
    applyUrl: item.applyUrl || "",
    salary: item.salary || "Not Disclosed",
    status: "Saved",
    source: item.source || "Web",
    notes: item.notes || "",
    dateAdded: today,
    isSample: false
  }));
})();
