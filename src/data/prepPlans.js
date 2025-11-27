export const prepPlanCatalog = {
  BE_CSE: {
    title: 'Engineering & Computer Science Tracks',
    tracks: [
      {
        id: 'gate_cs',
        name: 'GATE CS 90-Day Sprint',
        targetExam: 'GATE Computer Science & IT',
        duration: '90 Days',
        summary:
          'Focus on core CS concepts, consistent problem-solving, and timed mock tests to achieve a competitive rank.',
        timeline: [
          {
            window: 'Weeks 1 - 3',
            focus: 'Foundation & Syllabus Mapping',
            hoursPerDay: '4-5 hrs',
            tasks: [
              'Revise discrete mathematics, data structures, and algorithms using standard texts',
              'Create concept sheets for Operating Systems and Computer Networks',
              'Solve 25 previous year questions each day from GATE 2018-2022'
            ]
          },
          {
            window: 'Weeks 4 - 7',
            focus: 'Problem-Solving Drills',
            hoursPerDay: '5-6 hrs',
            tasks: [
              'Attempt full-length subject-wise tests every alternate day',
              'Analyze mistakes and build a revision backlog in Notion/Excel',
              'Join one weekend discussion group or Telegram session for clarifying doubts'
            ]
          },
          {
            window: 'Weeks 8 - 10',
            focus: 'Full-Length Mock Simulations',
            hoursPerDay: '6 hrs',
            tasks: [
              'Give 6 full-length mocks with 2-day revision gaps',
              'Practice high-weightage topics: Compiler Design, DBMS, Digital Logic',
              'Build formula flashcards and revise daily during morning slot'
            ]
          }
        ],
        checkpoints: [
          'Target 65% accuracy in previous year questions by Week 4',
          'Cross 70 marks in mock tests by Week 8',
          'Freeze formula sheet & shortcuts one week before exam'
        ],
        recommendedResources: [
          'GateOverflow PYQ database',
          'NPTEL lectures for OS and CN',
          'Made Easy practice sets'
        ]
      },
      {
        id: 'ssc_scientific_assistant',
        name: 'SSC Scientific Assistant Rapid Plan',
        targetExam: 'SSC Scientific Assistant (IMD)',
        duration: '60 Days',
        summary:
          'Blend technical revision with aptitude and general awareness to crack the Scientific Assistant recruitment.',
        timeline: [
          {
            window: 'Weeks 1 - 2',
            focus: 'Technical Refresh + Test Benchmark',
            hoursPerDay: '3-4 hrs',
            tasks: [
              'Revise electronics and instrumentation basics',
              'Attempt one combined mock to benchmark score',
              'Start daily 30-minute GA/Current Affairs capsule'
            ]
          },
          {
            window: 'Weeks 3 - 5',
            focus: 'Sectional Mastery',
            hoursPerDay: '4-5 hrs',
            tasks: [
              'Alternate days between technical and aptitude practice',
              'Complete two previous year papers per week',
              'Give mini-quizzes for meteorology basics and IMD updates'
            ]
          },
          {
            window: 'Week 6',
            focus: 'Mock & Revision Loop',
            hoursPerDay: '5 hrs',
            tasks: [
              'Give three full-length mocks on alternate days',
              'Summarize weak topics in a one-page revision sheet',
              'Plan logistics: admit card, travel, documentation'
            ]
          }
        ],
        checkpoints: [
          'Reach 70% accuracy in sectional tests',
          'Reduce negative marking incidents by 50% between mocks',
          'Finalize exam-day checklist one week before exam'
        ],
        recommendedResources: [
          'SSC Scientific Assistant PYQ booklets',
          'Adda247 mock series',
          'PIB & IMD official bulletins'
        ]
      }
    ]
  },
  BSC: {
    title: 'Science Graduates',
    tracks: [
      {
        id: 'ssc_cgl',
        name: 'SSC CGL Tier-I & II Plan',
        targetExam: 'SSC Combined Graduate Level',
        duration: '120 Days',
        summary: 'Balanced coverage of Quantitative Aptitude, Reasoning, English, and General Awareness with daily discipline.',
        timeline: [
          {
            window: 'Weeks 1 - 4',
            focus: 'Concept Reinforcement',
            hoursPerDay: '3-4 hrs',
            tasks: [
              'Quant: number systems, algebra, arithmetic basics (2 hrs/day)',
              'Reasoning sets (45 mins) and English vocab drills (30 mins)',
              'Weekly GA capsule + static GK mind maps'
            ]
          },
          {
            window: 'Weeks 5 - 10',
            focus: 'Speed & Accuracy',
            hoursPerDay: '4-5 hrs',
            tasks: [
              'Daily mock (alternate quant/reasoning focus)',
              'Error log maintenance and concept re-learning',
              'Tier-II specific practice: advanced math or English writing'
            ]
          },
          {
            window: 'Weeks 11 - 16',
            focus: 'Tier-II Deep Dive & Interview Prep',
            hoursPerDay: '5 hrs',
            tasks: [
              'Full-length mock every third day with detailed analysis',
              'Descriptive writing practice twice a week',
              'State and national scheme awareness for interview stage'
            ]
          }
        ],
        checkpoints: [
          'Attempt Tier-I mocks under 60 minutes with >75% accuracy',
          'Score 160+ in Tier-II quant by week 10',
          'Have personal HRQ responses ready (Why govt service, strengths)'
        ],
        recommendedResources: [
          'Oliveboard mock tests',
          'Anand Kumar Quant books',
          'Vision IAS PT365 for GA'
        ]
      },
      {
        id: 'state_psc',
        name: 'State PSC Integrated Prep',
        targetExam: 'KPSC / Other State PSC Combined Exams',
        duration: '150 Days',
        summary: 'Integrated preparation for prelims, mains, and interview leveraging science background for analytical papers.',
        timeline: [
          {
            window: 'Months 1 - 2',
            focus: 'Prelims Syllabus Mapping',
            hoursPerDay: '4 hrs',
            tasks: [
              'NCERT XI-XII polity, history, geography revisions',
              'Daily newspaper synopsis with fact-flashcards',
              'Weekly MCQ tests (100 questions) with error tracker'
            ]
          },
          {
            window: 'Months 3 - 4',
            focus: 'Mains Answer Writing',
            hoursPerDay: '5 hrs',
            tasks: [
              'GS Paper practice: science & tech, environment, governance',
              'Optional subject study plan (4 modules)',
              'Group discussions / peer review for answer scripts'
            ]
          },
          {
            window: 'Month 5',
            focus: 'Revision & Interview Start',
            hoursPerDay: '5 hrs',
            tasks: [
              'Full prelims mock every 4 days',
              'Prepare DAF (Detailed Application Form) notes',
              'Attend mock interview or record self-analysis videos'
            ]
          }
        ],
        checkpoints: [
          'Complete one NCERT cycle by end of month 1',
          'Write 30 mains answers per month with feedback',
          'Finalize optional subject micro-notes before mocks'
        ],
        recommendedResources: [
          'InsightsIAS prelims test series',
          'CSE mains answer writing telegram groups',
          'Yojana/Kurukshetra magazines'
        ]
      }
    ]
  },
  BA: {
    title: 'Arts & Humanities Graduates',
    tracks: [
      {
        id: 'upsc_csat',
        name: 'UPSC Civil Services Tracker',
        targetExam: 'UPSC CSE (Prelims + Mains)',
        duration: '180 Days',
        summary: 'Structured pathway leveraging humanities strengths while building CSAT and current affairs rigour.',
        timeline: [
          {
            window: 'Months 1 - 3',
            focus: 'NCERT & Current Affairs Foundation',
            hoursPerDay: '5 hrs',
            tasks: [
              'Finish NCERT class VI-XII backlog for History, Polity, Geography',
              'Daily The Hindu notes + PIB summary writing',
              'CSAT practice thrice a week (comprehension + numeracy)'
            ]
          },
          {
            window: 'Months 4 - 5',
            focus: 'Mains Answer Writing & Optional Prep',
            hoursPerDay: '6 hrs',
            tasks: [
              'Daily 2 mains answers or one essay per weekend',
              'Optional subject modules (Paper I & II) with weekly tests',
              'Monthly mock interview with peers or mentors'
            ]
          },
          {
            window: 'Month 6',
            focus: 'Prelims Power Revision',
            hoursPerDay: '6 hrs',
            tasks: [
              'Give 10 full-length prelims mocks (alternate days)',
              'Revise fact sheets: government schemes, environment, polity',
              'Finalize exam logistics and stress management routines'
            ]
          }
        ],
        checkpoints: [
          'Complete NCERT + standard books once by month 3',
          'Score 110+ in prelims mocks consistently',
          'Have optional subject micro notes ready 30 days before mains'
        ],
        recommendedResources: [
          'Vision IAS PT365 & Mains365',
          'ForumIAS answer writing initiatives',
          'Mrunal Economics videos'
        ]
      },
      {
        id: 'ssa_udc',
        name: 'Staff Selection Assistant / UDC Plan',
        targetExam: 'SSC CHSL / Assistant (Section Officer)',
        duration: '90 Days',
        summary: 'Exam-specific drills for Tier-I/Tier-II with focus on English and General Awareness strengths.',
        timeline: [
          {
            window: 'Weeks 1 - 4',
            focus: 'Baseline & Pattern Familiarity',
            hoursPerDay: '3 hrs',
            tasks: [
              'Daily English grammar + comprehension practice (1 hr)',
              'Quant foundational drills (30 mins) and reasoning puzzles (30 mins)',
              'Weekly GA capsule revision (budget, polity, current affairs)'
            ]
          },
          {
            window: 'Weeks 5 - 8',
            focus: 'Mock-Based Acceleration',
            hoursPerDay: '4 hrs',
            tasks: [
              'Tier-I mock test every third day with analysis',
              'Descriptive writing practice (letters, essays)',
              'Revise static GK modules each weekend'
            ]
          },
          {
            window: 'Weeks 9 - 12',
            focus: 'Tier-II & Skill Test Prep',
            hoursPerDay: '4 hrs',
            tasks: [
              'Practice typing / data entry speed daily (20 mins)',
              'Attempt Tier-II quant & English sectional tests',
              'Finalize document checklist and application tracker'
            ]
          }
        ],
        checkpoints: [
          'Reach 24/25 correct attempts in Tier-I English by Week 6',
          'Improve typing speed to 35+ wpm',
          'Complete 12 full-length mocks before exam'
        ],
        recommendedResources: [
          'Paramount SSC mock series',
          'English practice by Plinth to Paramount',
          'AffairsCloud daily quiz'
        ]
      }
    ]
  },
  BCOM: {
    title: 'Commerce Graduates',
    tracks: [
      {
        id: 'bank_po',
        name: 'Bank PO Integrated Plan',
        targetExam: 'IBPS / SBI PO',
        duration: '120 Days',
        summary: 'Daily quant reasoning, DI, and banking awareness drills culminating in mains + interview readiness.',
        timeline: [
          {
            window: 'Weeks 1 - 4',
            focus: 'Prelims Speed Foundation',
            hoursPerDay: '3-4 hrs',
            tasks: [
              'Quant practice (simplification, number series, DI) – 2 hrs/day',
              'Reasoning puzzles + seating arrangement (1 hr)',
              'Daily editorial reading + summary writing (30 mins)'
            ]
          },
          {
            window: 'Weeks 5 - 8',
            focus: 'Prelims to Mains Bridge',
            hoursPerDay: '4-5 hrs',
            tasks: [
              'Alternate days: Full-length prelims mock',
              'Banking awareness capsules + PIB updates',
              'Start mains descriptive writing and high-level reasoning'
            ]
          },
          {
            window: 'Weeks 9 - 16',
            focus: 'Mains Depth + Interview',
            hoursPerDay: '5 hrs',
            tasks: [
              'Daily mains mock (sectional) with error log',
              'Group discussions on financial topics',
              'Mock interview practice and HR question bank preparation'
            ]
          }
        ],
        checkpoints: [
          'Reach 70+ scores in prelims mock by Week 6',
          'Master 15 priority DI sets and 20 puzzle types',
          'Prepare personal banking awareness dossier before interview'
        ],
        recommendedResources: [
          'PracticeMock PO test series',
          'BankersAdda capsules',
          'RBI & SEBI annual reports'
        ]
      },
      {
        id: 'ssc_cga',
        name: 'SSC C&AG / Audit Officer Track',
        targetExam: 'SSC CGL (AAO / Audit Officer)',
        duration: '150 Days',
        summary: 'Commerce + audit focused plan aligning with SSC AAO paper requirements.',
        timeline: [
          {
            window: 'Months 1 - 2',
            focus: 'Core Commerce Refresh',
            hoursPerDay: '4 hrs',
            tasks: [
              'Accounting standards, cost accounting basics',
              'Economics (micro & macro) refresher',
              'Tier-I daily MCQs for quant and reasoning'
            ]
          },
          {
            window: 'Months 3 - 4',
            focus: 'Tier-II Paper & Descriptive',
            hoursPerDay: '4-5 hrs',
            tasks: [
              'Paper IV (Finance & Accounting) practice daily',
              'Monthly descriptive essay/letter writing practice',
              'Mock interviews with focus on audit scenarios'
            ]
          },
          {
            window: 'Month 5',
            focus: 'Revision & Mock Drills',
            hoursPerDay: '5 hrs',
            tasks: [
              'Full-length Tier-I & Tier-II mocks alternate days',
              'Revise formula sheets and accounting standards summary',
              'Prepare interview dossier (achievements, commerce insights)'
            ]
          }
        ],
        checkpoints: [
          'Finish ICAI study material scan by month 2',
          'Score 150+ in Paper IV mock tests',
          'Prepare portfolio of audit case studies for interview'
        ],
        recommendedResources: [
          'CA Inter notes (Accounts & Cost)',
          'SSC AAO special mock series',
          'Economic Survey and Budget highlights'
        ]
      }
    ]
  },
  DIPLOMA: {
    title: 'Diploma & Technical Cadre',
    tracks: [
      {
        id: 'ssc_je',
        name: 'SSC Junior Engineer Sprint',
        targetExam: 'SSC JE (Civil / Mechanical / Electrical)',
        duration: '100 Days',
        summary: 'Bridge theory & practice with structured PYQ analysis and mock drills for diploma aspirants.',
        timeline: [
          {
            window: 'Weeks 1 - 4',
            focus: 'Core Concept Mapping',
            hoursPerDay: '3-4 hrs',
            tasks: [
              'Subject-wise PYQ analysis (Civil/Mech/EE)',
              'Daily formula sheet consolidation',
              'General Intelligence & Reasoning practice (30 mins)'
            ]
          },
          {
            window: 'Weeks 5 - 8',
            focus: 'Sectional Tests & Speed Building',
            hoursPerDay: '4-5 hrs',
            tasks: [
              'Alternate days: Technical mock tests',
              'General Awareness capsule study (1 hr)',
              'Solve manual numericals for key topics (Strength of Materials, Thermodynamics, Circuits)'
            ]
          },
          {
            window: 'Weeks 9 - 14',
            focus: 'Revision & Mock Loop',
            hoursPerDay: '5 hrs',
            tasks: [
              'Solve 10 full-length tests with review',
              'Finalize short notes and quick revision charts',
              'Weekly physical/mental fitness routine for medical tests'
            ]
          }
        ],
        checkpoints: [
          'Complete PYQ coverage by week 4',
          'Hit 120+ in mock tests consistently by week 9',
          'Prepare document checklist & verification plan'
        ],
        recommendedResources: [
          'SSC JE by Made Easy',
          'Gradeup mock tests',
          'Technical standard books (R.K. Jain, B.L. Theraja)'
        ]
      }
    ]
  }
};

export const planStatusLabels = {
  foundation: 'Foundation',
  practice: 'Practice',
  mastery: 'Mastery'
};
