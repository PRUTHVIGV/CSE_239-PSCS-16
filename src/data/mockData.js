

export const samplePrompts = [
  "Show me latest government jobs from PGRKAM",
  "When is the next UPSC exam and how to prepare?",
  "What documents do I need for government job applications?",
  "Find previous year question papers for civil services",
  "Help me prepare for banking sector exams",
  "Refresh job data from PGRKAM.com"
];

export const teamMembers = [
  {
    name: "PRUTHVI G V",
    role: "AI/ML Developer",
    image: "/api/placeholder/150/150"
  },
  {
    name: "ANIL K M",
    role: "Web Developer",
    image: "/api/placeholder/150/150"
  },
  {
    name: "ABISHEK B G",
    role: "Developer",
    image: "/api/placeholder/150/150"
  }
];

export const degrees = [
  { value: 'BE_CSE', label: 'B.E. / B.Tech - Computer Science' },
  { value: 'BSC', label: 'B.Sc. (Science)' },
  { value: 'BA', label: 'B.A. (Arts)' },
  { value: 'BCOM', label: 'B.Com (Commerce)' },
  { value: 'DIPLOMA', label: 'Diploma (Engineering)' },
];

export const examPapersByDegree = {
  BE_CSE: [
    { title: 'UPSC Previous Question Papers – Official Portal', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2022)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – CSAT Paper 2 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Mains – Previous Year Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Optional Subject Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'GATE 2026 – All Question Papers & Answer Keys', url: 'https://gate2026.iitg.ac.in/download.html', type: 'Previous Year Paper' },
    { title: 'GATE CS – 2025 Question Papers (CS-1 & CS-2)', url: 'https://gate2026.iitg.ac.in/download.html', type: 'Previous Year Paper' },
    { title: 'GATE CS – 2024 Question Papers', url: 'https://gate2026.iitg.ac.in/download.html', type: 'Previous Year Paper' },
    { title: 'GATE CS – 2023 Question Papers', url: 'https://gate2026.iitg.ac.in/download.html', type: 'Previous Year Paper' },
    { title: 'GATE CS – 2022 Question Papers', url: 'https://gate2026.iitg.ac.in/download.html', type: 'Previous Year Paper' },
    { title: 'GATE CS – Bulk Download (2007-2025)', url: 'https://gate2026.iitg.ac.in/download.html', type: 'Previous Year Paper' },
    { title: 'B.Tech Previous Year Question Papers 2024-25', url: 'https://pkace.in/b-tech-previous-year-question-papers-2024%E2%80%9125/', type: 'Previous Year Paper' },
    { title: 'ISRO Scientist (CS) – Sample Paper', url: 'https://www.isro.gov.in/', type: 'Sample Paper' },
    { title: 'SSC Scientific Assistant (IMD) – CS Syllabus Pack', url: 'https://ssc.nic.in/', type: 'Syllabus & Papers' },
    { title: 'DRDO Scientist B (CS) – Previous Year Papers', url: 'https://www.drdo.gov.in/', type: 'Previous Year Paper' },
    { title: 'BARC CS – Mock Test Series', url: 'https://www.barc.gov.in/', type: 'Mock Test' },
    { title: 'NIC Scientist B – Practice Papers', url: 'https://www.nic.in/', type: 'Practice Set' },
  ],
  BSC: [
    { title: 'UPSC Previous Question Papers – Official Portal', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2022)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – CSAT Paper 2 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Mains – Previous Year Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Optional Subject Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'SSC CGL – Quant/Reasoning Practice Set 2024', url: 'https://ssc.nic.in/', type: 'Practice Set' },
    { title: 'SSC CGL – Previous Year Papers (2020-2023)', url: 'https://ssc.nic.in/', type: 'Previous Year Paper' },
    { title: 'Bank PO – Aptitude Mock Test 01', url: 'https://www.ibps.in/', type: 'Mock Test' },
    { title: 'Bank PO – Aptitude Mock Test 02', url: 'https://www.ibps.in/', type: 'Mock Test' },
    { title: 'Railways RRB NTPC – PYQ Compilation 2023', url: 'https://indianrailways.gov.in/', type: 'Previous Year Paper' },
    { title: 'SSC CHSL – Tier 1 Previous Year Papers', url: 'https://ssc.nic.in/', type: 'Previous Year Paper' },
    { title: 'SSC MTS – Practice Papers', url: 'https://ssc.nic.in/', type: 'Practice Set' },
    { title: 'LIC AAO – Quantitative Aptitude', url: 'https://licindia.in/', type: 'Practice Set' },
  ],
  BA: [
    { title: 'UPSC Previous Question Papers – Official Portal', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2022)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – CSAT Paper 2 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Mains – Previous Year Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Optional Subject Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'MPSC Prelims – GS Paper 1 (Mumbai)', url: 'https://www.mpsc.gov.in/', type: 'Previous Year Paper' },
    { title: 'DSSSB TGT/PGT – Previous Year Papers (Delhi)', url: 'https://dsssb.delhi.gov.in/', type: 'Previous Year Paper' },
    { title: 'TSPSC Group 1 – GS Practice Set (Hyderabad)', url: 'https://www.tspsc.gov.in/', type: 'Practice Set' },
    { title: 'State PSC – GS Practice Set', url: '#', type: 'Practice Set' },
    { title: 'SSC CHSL – English Practice Pack', url: 'https://ssc.nic.in/', type: 'Practice Pack' },
    { title: 'SSC CGL – English Previous Year Papers', url: 'https://ssc.nic.in/', type: 'Previous Year Paper' },
    { title: 'KPSC Group 2 – Previous Year Papers (Karnataka)', url: 'https://kpsc.kar.nic.in/', type: 'Previous Year Paper' },
  ],
  BCOM: [
    { title: 'UPSC Previous Question Papers – Official Portal', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2022)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – CSAT Paper 2 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Mains – Previous Year Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Optional Subject Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'Bank PO/Clerk – Quantitative Aptitude Booster', url: 'https://www.ibps.in/', type: 'Practice Set' },
    { title: 'Bank PO/Clerk – Reasoning Ability Practice', url: 'https://www.ibps.in/', type: 'Practice Set' },
    { title: 'SBI PO – Previous Year Papers (2020-2023)', url: 'https://www.sbi.co.in/', type: 'Previous Year Paper' },
    { title: 'SSC CGL – Accounts & Finance Pack', url: 'https://ssc.nic.in/', type: 'Practice Pack' },
    { title: 'Insurance AO – Mock Test 01', url: 'https://licindia.in/', type: 'Mock Test' },
    { title: 'RBI Grade B – Previous Year Papers', url: 'https://www.rbi.org.in/', type: 'Previous Year Paper' },
    { title: 'SBI Clerk – Practice Papers', url: 'https://www.sbi.co.in/', type: 'Practice Set' },
    { title: 'IBPS RRB PO – Previous Year Papers', url: 'https://www.ibps.in/', type: 'Previous Year Paper' },
  ],
  DIPLOMA: [
    { title: 'UPSC Previous Question Papers – Official Portal', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – GS Paper 1 (2022)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Prelims – CSAT Paper 2 (2023)', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Mains – Previous Year Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'UPSC Optional Subject Papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', type: 'Previous Year Paper' },
    { title: 'SSC JE – Previous Year Papers (All Branches)', url: 'https://ssc.nic.in/', type: 'Previous Year Paper' },
    { title: 'SSC JE Civil – Previous Year Papers', url: 'https://ssc.nic.in/', type: 'Previous Year Paper' },
    { title: 'SSC JE Mechanical – Previous Year Papers', url: 'https://ssc.nic.in/', type: 'Previous Year Paper' },
    { title: 'SSC JE Electrical – Previous Year Papers', url: 'https://ssc.nic.in/', type: 'Previous Year Paper' },
    { title: 'Railways JE – Sample Paper', url: 'https://indianrailways.gov.in/', type: 'Sample Paper' },
    { title: 'Railways JE – Previous Year Papers', url: 'https://indianrailways.gov.in/', type: 'Previous Year Paper' },
    { title: 'State PSU Technician – Practice Set', url: '#', type: 'Practice Set' },
    { title: 'DMRC JE – Previous Year Papers (Delhi)', url: 'https://www.delhimetrorail.com/', type: 'Previous Year Paper' },
  ],
};