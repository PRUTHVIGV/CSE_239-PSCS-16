// AI Chat Service - Intelligent response generation for CarrerVault
import { fetchPGRKAMJobs } from './pgrkamaApi';

// Knowledge base for government job information
const KNOWLEDGE_BASE = {
  exams: {
    upsc: {
      name: 'UPSC Civil Services Examination',
      frequency: 'Annual',
      stages: ['Prelims', 'Mains', 'Interview'],
      eligibility: 'Bachelor\'s degree from recognized university',
      ageLimit: '21-32 years (general category)',
      website: 'https://upsc.gov.in'
    },
    kpsc: {
      name: 'Karnataka Public Service Commission',
      frequency: 'Multiple times per year',
      stages: ['Prelims', 'Mains', 'Interview'],
      eligibility: 'Varies by post',
      ageLimit: 'Varies by post',
      website: 'https://kpsc.kar.nic.in'
    },
    ssc: {
      name: 'Staff Selection Commission',
      frequency: 'Multiple times per year',
      stages: ['Tier 1', 'Tier 2', 'Tier 3', 'Tier 4'],
      eligibility: 'Varies by post (10th, 12th, Graduation)',
      ageLimit: 'Varies by post',
      website: 'https://ssc.nic.in'
    },
    banking: {
      name: 'Banking Sector Exams (IBPS, SBI)',
      frequency: 'Annual',
      stages: ['Prelims', 'Mains', 'Interview'],
      eligibility: 'Graduation from recognized university',
      ageLimit: '20-30 years (varies)',
      website: 'https://www.ibps.in'
    }
  },
  documents: [
    'Educational certificates (10th, 12th, Graduation)',
    'Identity proof (Aadhaar, PAN, Voter ID)',
    'Caste certificate (if applicable)',
    'Income certificate (for fee exemption)',
    'Passport size photographs',
    'Signature scan',
    'Domicile certificate (for state PSC)',
    'Experience certificates (if required)'
  ],
  preparation: {
    tips: [
      'Start with NCERT books for basic concepts',
      'Follow current affairs daily (The Hindu, Indian Express)',
      'Practice previous year question papers',
      'Take regular mock tests',
      'Focus on time management',
      'Revise regularly',
      'Join study groups or coaching if needed'
    ],
    resources: [
      'Previous year question papers from official websites',
      'NCERT textbooks (6th to 12th standard)',
      'Standard reference books for each subject',
      'Online mock test platforms',
      'Current affairs magazines',
      'Government websites for official notifications'
    ]
  }
};

// Extract intent from user query
const extractIntent = (query) => {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('job') || lowerQuery.includes('vacancy') || lowerQuery.includes('pgrkam') || lowerQuery.includes('recruitment')) {
    return 'job_search';
  }
  if (lowerQuery.includes('exam') || lowerQuery.includes('test') || lowerQuery.includes('prelims') || lowerQuery.includes('mains')) {
    return 'exam_info';
  }
  if (lowerQuery.includes('document') || lowerQuery.includes('certificate') || lowerQuery.includes('required')) {
    return 'documents';
  }
  if (lowerQuery.includes('prepare') || lowerQuery.includes('study') || lowerQuery.includes('syllabus') || lowerQuery.includes('book')) {
    return 'preparation';
  }
  if (lowerQuery.includes('eligibility') || lowerQuery.includes('qualification') || lowerQuery.includes('age')) {
    return 'eligibility';
  }
  if (lowerQuery.includes('refresh') || lowerQuery.includes('update') || lowerQuery.includes('latest')) {
    return 'refresh';
  }
  if (lowerQuery.includes('help') || lowerQuery.includes('how') || lowerQuery.includes('what')) {
    return 'help';
  }
  
  return 'general';
};

// Extract specialization from query
const extractSpecialization = (query) => {
  const lowerQuery = query.toLowerCase();
  const specializations = [
    'civil', 'cse', 'computer', 'mechanical', 'electrical', 'electronics', 
    'chemical', 'cyber', 'cybersecurity', 'administration', 'finance', 
    'police', 'nursing', 'teacher', 'law', 'commerce'
  ];
  
  for (const spec of specializations) {
    if (lowerQuery.includes(spec)) {
      return spec;
    }
  }
  return null;
};

// Generate intelligent response
export const generateAIResponse = async (userQuery) => {
  const intent = extractIntent(userQuery);
  const specialization = extractSpecialization(userQuery);
  
  let response = '';
  let source = 'CarrerVault AI';
  let actions = [];
  
  try {
    switch (intent) {
      case 'job_search':
        response = `I'm searching for government jobs matching your query...\n\n`;
        
        // Try to fetch relevant jobs
        try {
          const allJobs = await fetchPGRKAMJobs('');
          let relevantJobs = allJobs;
          
          if (specialization) {
            const keywords = {
              'civil': ['civil', 'engineer', 'pwd', 'construction'],
              'cse': ['computer', 'cs', 'it', 'software', 'programming'],
              'computer': ['computer', 'cs', 'it', 'software'],
              'mechanical': ['mechanical', 'engineer', 'vehicle'],
              'electrical': ['electrical', 'engineer', 'power'],
              'cyber': ['cyber', 'security', 'information security'],
              'administration': ['officer', 'collector', 'secretariat'],
              'finance': ['finance', 'accountant', 'accounts'],
              'police': ['police', 'sub inspector', 'constable']
            };
            
            const specKeywords = keywords[specialization] || [specialization];
            relevantJobs = allJobs.filter(job => {
              const jobText = `${job.title} ${job.company} ${job.skills.join(' ')}`.toLowerCase();
              return specKeywords.some(keyword => jobText.includes(keyword));
            });
          }
          
          if (relevantJobs.length > 0) {
            response += `Found ${relevantJobs.length} relevant government job${relevantJobs.length > 1 ? 's' : ''}:\n\n`;
            relevantJobs.slice(0, 5).forEach((job, idx) => {
              response += `${idx + 1}. ${job.title}\n`;
              response += `   Company: ${job.company}\n`;
              response += `   Location: ${job.location}\n`;
              response += `   Salary: ${job.salary}\n`;
              if (job.applicationLink) {
                response += `   Apply: ${job.applicationLink}\n`;
              }
              response += `\n`;
            });
            
            if (relevantJobs.length > 5) {
              response += `... and ${relevantJobs.length - 5} more jobs. Use the Job Matcher section to see all results.\n`;
            }
            
            response += `\n💡 Tip: Use the "Find Matching Jobs" section above to search with specific filters like location and specialization.`;
            source = 'Live PGRKAM.com Data';
          } else {
            response += `I couldn't find specific jobs matching "${userQuery}" right now.\n\n`;
            response += `Try:\n`;
            response += `• Using the Job Matcher section with your specialization\n`;
            response += `• Checking back later for new postings\n`;
            response += `• Visiting PGRKAM.com directly for latest updates`;
          }
        } catch (error) {
          response += `I'm having trouble fetching live job data right now. Please try:\n`;
          response += `• Using the Job Matcher section on this page\n`;
          response += `• Visiting PGRKAM.com directly\n`;
          response += `• Refreshing the page and trying again`;
        }
        break;
        
      case 'exam_info':
        const examKeywords = {
          'upsc': 'upsc',
          'kpsc': 'kpsc',
          'ssc': 'ssc',
          'banking': 'banking',
          'bank': 'banking',
          'sbi': 'banking',
          'ibps': 'banking'
        };
        
        let examType = null;
        for (const [key, value] of Object.entries(examKeywords)) {
          if (userQuery.toLowerCase().includes(key)) {
            examType = value;
            break;
          }
        }
        
        if (examType && KNOWLEDGE_BASE.exams[examType]) {
          const exam = KNOWLEDGE_BASE.exams[examType];
          response = `📚 ${exam.name}\n\n`;
          response += `📅 Frequency: ${exam.frequency}\n`;
          response += `📋 Stages: ${exam.stages.join(' → ')}\n`;
          response += `🎓 Eligibility: ${exam.eligibility}\n`;
          response += `👤 Age Limit: ${exam.ageLimit}\n`;
          response += `🌐 Official Website: ${exam.website}\n\n`;
          response += `💡 For detailed syllabus and previous year papers, check the Exam Preparation section on this page.`;
        } else {
          response = `Here's information about major government exams:\n\n`;
          Object.values(KNOWLEDGE_BASE.exams).forEach(exam => {
            response += `• ${exam.name} - ${exam.website}\n`;
          });
          response += `\n💡 Ask about a specific exam (e.g., "Tell me about UPSC") for detailed information.`;
        }
        break;
        
      case 'documents':
        response = `📄 Documents Required for Government Job Applications:\n\n`;
        KNOWLEDGE_BASE.documents.forEach((doc, idx) => {
          response += `${idx + 1}. ${doc}\n`;
        });
        response += `\n💡 Note: Requirements may vary by post. Always check the official notification for specific requirements.`;
        break;
        
      case 'preparation':
        response = `📖 Government Exam Preparation Guide:\n\n`;
        response += `🎯 Key Tips:\n`;
        KNOWLEDGE_BASE.preparation.tips.forEach((tip, idx) => {
          response += `${idx + 1}. ${tip}\n`;
        });
        response += `\n📚 Recommended Resources:\n`;
        KNOWLEDGE_BASE.preparation.resources.forEach((resource, idx) => {
          response += `${idx + 1}. ${resource}\n`;
        });
        response += `\n💡 Use the Exam Preparation section on this page to access previous year papers and study materials.`;
        break;
        
      case 'eligibility':
        response = `✅ Eligibility Criteria for Government Jobs:\n\n`;
        response += `General Requirements:\n`;
        response += `• Educational Qualification: Varies by post (10th, 12th, Graduation, Post-Graduation)\n`;
        response += `• Age Limit: Usually 18-35 years (relaxations for reserved categories)\n`;
        response += `• Nationality: Indian citizen\n`;
        response += `• Language: Proficiency in local/state language may be required\n\n`;
        response += `💡 Specific eligibility varies by post. Check the official notification for exact requirements.`;
        break;
        
      case 'refresh':
        response = `🔄 Refreshing job data...\n\n`;
        response += `To get the latest jobs:\n`;
        response += `1. Click "Refresh Live Data" button in the Job Matcher section\n`;
        response += `2. Or use the "Find Matching Jobs" form with your preferences\n`;
        response += `3. Visit PGRKAM.com directly for real-time updates\n\n`;
        response += `💡 Job data is updated regularly from official government portals.`;
        break;
        
      case 'help':
        response = `👋 I'm CarrerVault AI, here to help you with government job information!\n\n`;
        response += `I can help you with:\n`;
        response += `• 🔍 Finding government jobs (try: "Show me civil engineering jobs")\n`;
        response += `• 📚 Exam information (try: "Tell me about UPSC exam")\n`;
        response += `• 📄 Required documents (try: "What documents do I need?")\n`;
        response += `• 📖 Preparation tips (try: "How to prepare for government exams?")\n`;
        response += `• ✅ Eligibility criteria (try: "What's the eligibility for banking jobs?")\n\n`;
        response += `💡 You can also use the Job Matcher section to search for jobs with specific filters.`;
        break;
        
      default:
        response = `I understand you're asking about "${userQuery}".\n\n`;
        response += `I can help you with:\n`;
        response += `• Finding government jobs\n`;
        response += `• Exam information and preparation\n`;
        response += `• Required documents\n`;
        response += `• Eligibility criteria\n\n`;
        response += `Try asking:\n`;
        response += `• "Show me latest government jobs"\n`;
        response += `• "Tell me about UPSC exam"\n`;
        response += `• "What documents do I need?"\n`;
        response += `• "How to prepare for government exams?"`;
    }
    
    return {
      content: response.trim(),
      source,
      actions
    };
    
  } catch (error) {
    console.error('AI response generation error:', error);
    return {
      content: `I encountered an error processing your query. Please try rephrasing your question or use the Job Matcher section to search for jobs directly.\n\nIf the problem persists, please refresh the page.`,
      source: 'CarrerVault AI',
      actions: []
    };
  }
};

