/**
 * config.js
 * Centralized faculty & institution configuration.
 * Edit this file to personalize the entire site for another faculty member.
 * Do NOT put academic content (subjects/modules) here — that lives in materials/academic-index.json.
 */

const SITE_CONFIG = {
  // ---------- Website ----------
  websiteTitle: "Andrews Jose | Faculty Learning Portal",
  welcomeMessage: "Welcome! Explore course materials, module-wise notes, assignments and learning resources to support your academic journey.",
  currentAcademicYear: "2026-2027",

  theme: {
    primaryColor: "#17365D",
    accentColor: "#008080"
  },

  // ---------- Institution ----------
  college: {
    name: "Viswajyothi College of Engineering and Technology",
    shortName: "VJCET",
    website: "https://vjcet.org/",
    logo: "assets/college-logo.png"
  },

  // ---------- Faculty ----------
  faculty: {
    name: "Andrews Jose",
    designation: "Assistant Professor (VJCET role; current designation to be confirmed)",
    department: "Computer Science and Engineering",
    photo: "assets/faculty-photo.jpg",
    email: "andrewsjoz@gmail.com",
    contactNumber: "", // optional — leave blank to hide

    about: "Andrews Jose is a computer science educator and researcher with over 15 years of academic experience. His work includes teaching, curriculum development, student mentoring, academic quality assurance and accreditation. He developed Accredit360 to support institutional accreditation.",

    education: [
      "B.Tech in Computer Science and Engineering",
      "M.Tech in Computer Vision and Image Processing (CSE)",
      "Ph.D. (Pursuing) — Medical Image Processing; thesis submitted"
    ],

    teachingExperience: "Over 15 years of academic experience",

    expertise: [
      "Artificial Intelligence",
      "Machine Learning",
      "Database Management Systems",
      "Data Mining",
      "Computer Vision and Image Processing",
      "Software Engineering"
    ],

    researchInterests: [
      "Medical Image Processing",
      "Deep Learning",
      "Computer Vision",
      "CT-based Liver Cancer Analysis"
    ],

    publications: [], // optional — leave empty to hide section

    achievements: [
      "Developer of Accredit360 (institutional accreditation support tool)",
      "Experience in NBA, NAAC, autonomy, IQAC and Academic Council coordination"
    ],

    links: {
      linkedin: "https://linkedin.com/in/andrewsjose",
      googleScholar: "" // optional — leave blank to hide
    }
  }
};
