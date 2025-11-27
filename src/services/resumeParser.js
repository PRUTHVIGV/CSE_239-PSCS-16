export const parseResume = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        let text = '';
        if (file.type === 'application/pdf') {
          text = await extractTextFromPDF(e.target.result);
        } else {
          text = e.target.result;
        }
        const parsedData = extractResumeData(text);
        resolve(parsedData);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    
    if (file.type === 'application/pdf') {
      reader.readAsArrayBuffer(file);
    } else {
      reader.readAsText(file);
    }
  });
};

const extractTextFromPDF = async (arrayBuffer) => {
  try {
    const uint8Array = new Uint8Array(arrayBuffer);
    const text = new TextDecoder('utf-8').decode(uint8Array);
    return text;
  } catch (error) {
    return '';
  }
};

const extractResumeData = (text) => {
  const lowerText = text.toLowerCase();
  
  const skills = [];
  const skillKeywords = [
    'javascript', 'python', 'java', 'react', 'node', 'sql', 'html', 'css',
    'civil', 'mechanical', 'electrical', 'electronics', 'computer', 'software',
    'engineering', 'management', 'finance', 'accounting', 'teaching', 'administration',
    'public administration', 'law', 'legal', 'nursing', 'medical', 'police',
    'biotechnology', 'chemical', 'agriculture', 'architecture', 'commerce'
  ];
  
  skillKeywords.forEach(skill => {
    if (lowerText.includes(skill)) {
      skills.push(skill);
    }
  });
  
  let education = 'Graduate';
  let degree = '';
  let specialization = '';
  
  if (lowerText.includes('b.tech') || lowerText.includes('b.e.') || lowerText.includes('bachelor of technology') || lowerText.includes('bachelor of engineering')) {
    education = 'B.Tech/B.E.';
    degree = 'btech';
  }
  if (lowerText.includes('m.tech') || lowerText.includes('m.e.') || lowerText.includes('master of technology')) {
    education = 'M.Tech/M.E.';
    degree = 'mtech';
  }
  if (lowerText.includes('bca') || lowerText.includes('bachelor of computer')) {
    education = 'BCA';
    degree = 'bca';
  }
  if (lowerText.includes('mca') || lowerText.includes('master of computer')) {
    education = 'MCA';
    degree = 'mca';
  }
  if (lowerText.includes('b.sc') || lowerText.includes('bachelor of science')) {
    education = 'B.Sc';
    degree = 'bsc';
  }
  if (lowerText.includes('m.sc') || lowerText.includes('master of science')) {
    education = 'M.Sc';
    degree = 'msc';
  }
  if (lowerText.includes('b.a.') || lowerText.includes('bachelor of arts')) {
    education = 'B.A.';
    degree = 'ba';
  }
  if (lowerText.includes('m.a.') || lowerText.includes('master of arts')) {
    education = 'M.A.';
    degree = 'ma';
  }
  if (lowerText.includes('b.com') || lowerText.includes('bachelor of commerce')) {
    education = 'B.Com';
    degree = 'bcom';
  }
  if (lowerText.includes('m.com') || lowerText.includes('master of commerce')) {
    education = 'M.Com';
    degree = 'mcom';
  }
  if (lowerText.includes('mba')) {
    education = 'MBA';
    degree = 'mba';
  }
  if (lowerText.includes('diploma')) {
    education = 'Diploma';
    degree = 'diploma';
  }
  
  if (lowerText.includes('civil engineering') || lowerText.includes('civil engineer')) specialization = 'civil engineering';
  else if (lowerText.includes('computer science') || lowerText.includes('cse')) specialization = 'computer science';
  else if (lowerText.includes('mechanical engineering') || lowerText.includes('mechanical engineer')) specialization = 'mechanical engineering';
  else if (lowerText.includes('electrical engineering') || lowerText.includes('electrical engineer')) specialization = 'electrical engineering';
  else if (lowerText.includes('electronics') || lowerText.includes('ece')) specialization = 'electronics engineering';
  else if (lowerText.includes('information technology') || lowerText.includes('it')) specialization = 'computer science';
  
  const expMatch = text.match(/(\d+)\s*(year|yr)/i);
  const experience = expMatch ? parseInt(expMatch[1]) : 0;
  
  return {
    skills,
    education,
    degree,
    specialization,
    experience,
    rawText: text
  };
};

export const matchJobsToResume = (resumeData, allJobs) => {
  return allJobs.map(job => {
    let score = 40;
    
    const jobTitle = job.title.toLowerCase();
    const jobSkills = job.skills.map(s => s.toLowerCase());
    const resumeSkills = resumeData.skills.map(s => s.toLowerCase());
    const resumeSpec = resumeData.specialization?.toLowerCase() || '';
    
    let matchCount = 0;
    resumeSkills.forEach(skill => {
      if (jobSkills.some(js => js.includes(skill) || skill.includes(js)) || jobTitle.includes(skill)) {
        matchCount++;
        score += 15;
      }
    });
    
    if (resumeSpec && (jobTitle.includes(resumeSpec) || jobSkills.some(js => js.includes(resumeSpec)))) {
      score += 25;
    }
    
    if (jobTitle.includes('engineer') && resumeData.education.includes('Tech')) {
      score += 20;
    }
    if (jobTitle.includes('officer') && (resumeData.education.includes('B.A') || resumeData.education.includes('M.A'))) {
      score += 20;
    }
    if ((jobTitle.includes('account') || jobTitle.includes('finance')) && resumeData.education.includes('Com')) {
      score += 20;
    }
    
    if (resumeData.experience >= 2) score += 10;
    if (resumeData.experience >= 5) score += 5;
    
    return {
      ...job,
      matchScore: Math.min(98, Math.max(matchCount > 0 ? 65 : 50, score))
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
};