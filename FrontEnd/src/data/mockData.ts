// ============================================================
// ResumeIQ — Centralized Mock Data
// All mock values in one place for easy replacement with API data
// ============================================================

import type {
  ResumeAnalysis,
  HistoryEntry,
  RecruiterData,
  Candidate,
  AnalysisStep,
} from '../types';

// ── Analysis Steps (for loading page) ────────────────────────
export const analysisSteps: AnalysisStep[] = [
  { id: 'upload', label: 'Resume uploaded', status: 'pending' },
  { id: 'extract', label: 'Extracting resume information', status: 'pending' },
  { id: 'analyze', label: 'Analyzing skills and experience', status: 'pending' },
  { id: 'ats', label: 'Checking ATS compatibility', status: 'pending' },
  { id: 'recommend', label: 'Generating recommendations', status: 'pending' },
];

// ── Primary Analysis Result ──────────────────────────────────
export const mockAnalysis: ResumeAnalysis = {
  id: 'analysis-001',
  fileName: 'Chinmayi_Bharambe_Resume.pdf',
  fileSize: '245 KB',
  analysisDate: 'August 20, 2026',
  overallScore: 82,
  overallLabel: 'Strong Resume',
  overallDescription:
    'Your resume has a strong foundation with some opportunities for improvement.',
  scoreBreakdown: [
    {
      label: 'Skills Match',
      score: 86,
      maxScore: 100,
      description: 'Strong alignment with the target role.',
    },
    {
      label: 'Experience Relevance',
      score: 79,
      maxScore: 100,
      description: 'Good experience coverage with room for more impact.',
    },
    {
      label: 'ATS Compatibility',
      score: 84,
      maxScore: 100,
      description: 'Well-structured for applicant tracking systems.',
    },
    {
      label: 'Formatting',
      score: 81,
      maxScore: 100,
      description: 'Clean layout with minor improvements possible.',
    },
  ],
  profile: {
    name: 'Chinmayi Bharambe',
    title: 'Frontend Developer',
    yearsOfExperience: 3,
    email: 'chinmayi.bharambe@email.com',
    phone: '+91 98765 43210',
    location: 'Pune, India',
    topSkills: ['Java', 'React', 'JavaScript', 'SQL', 'Git', 'HTML', 'CSS'],
  },
  resumeSummary:
    'A detail-oriented frontend developer with 3 years of experience building responsive web applications using React, JavaScript, and modern CSS frameworks. Demonstrated ability to collaborate in agile teams, deliver user-centric interfaces, and integrate RESTful APIs. Strong foundation in computer science fundamentals with hands-on project experience in full-stack development.',
  strengths: [
    {
      id: 's1',
      title: 'Strong technical skill coverage',
      description:
        'Your resume clearly highlights several relevant technical skills including React, JavaScript, and modern development tools.',
    },
    {
      id: 's2',
      title: 'Clear project experience',
      description:
        'Projects provide evidence of practical development experience and demonstrate your ability to build real-world applications.',
    },
    {
      id: 's3',
      title: 'Well-organized structure',
      description:
        'Your resume follows a logical flow with clearly defined sections that make it easy to scan and evaluate.',
    },
    {
      id: 's4',
      title: 'Relevant education background',
      description:
        'Your educational qualifications align well with the target role and industry expectations.',
    },
  ],
  improvements: [
    {
      id: 'i1',
      title: 'Add measurable achievements',
      description:
        'Some experience descriptions focus on responsibilities instead of measurable outcomes.',
      suggestion:
        'Quantify your impact — e.g., "Improved page load time by 40%" or "Delivered features used by 10,000+ users."',
    },
    {
      id: 'i2',
      title: 'Improve keyword alignment',
      description:
        'Several role-specific keywords are missing from your resume.',
      suggestion:
        'Review the job description and naturally incorporate relevant keywords like TypeScript, Docker, or CI/CD into your experience.',
    },
    {
      id: 'i3',
      title: 'Strengthen professional summary',
      description:
        'The professional summary could better highlight your unique value proposition.',
      suggestion:
        'Open with a compelling 2–3 sentence summary that emphasizes your specialization, years of experience, and key achievements.',
    },
    {
      id: 'i4',
      title: 'Add more action verbs',
      description:
        'Some bullet points start with passive language or generic phrases.',
      suggestion:
        'Begin each bullet with a strong action verb: Developed, Architected, Optimized, Led, Implemented, Designed.',
    },
  ],
  missingKeywords: [
    { id: 'k1', keyword: 'TypeScript' },
    { id: 'k2', keyword: 'REST API' },
    { id: 'k3', keyword: 'Docker' },
    { id: 'k4', keyword: 'AWS' },
    { id: 'k5', keyword: 'CI/CD' },
  ],
  atsScore: 84,
  atsChecks: [
    { id: 'ats1', label: 'Standard section headings', status: 'pass' },
    { id: 'ats2', label: 'Text is machine-readable', status: 'pass' },
    { id: 'ats3', label: 'Consistent formatting', status: 'pass' },
    { id: 'ats4', label: 'Clear skills section', status: 'pass' },
    { id: 'ats5', label: 'Some formatting could be simplified', status: 'warning' },
  ],
  atsDescription:
    'ATS compatibility measures how easily common applicant tracking systems can parse your resume.',
  recommendations: [
    { id: 'r1', order: 1, text: 'Add measurable results to your experience bullets.' },
    { id: 'r2', order: 2, text: 'Include missing job-specific keywords where relevant.' },
    { id: 'r3', order: 3, text: 'Keep section headings simple and standard.' },
    { id: 'r4', order: 4, text: 'Strengthen the professional summary.' },
    { id: 'r5', order: 5, text: 'Review formatting for ATS readability.' },
  ],
  scoreExplanations: [
    {
      id: 'se1',
      category: 'Skills',
      explanation:
        'Your resume lists 7 relevant technical skills that align well with common job requirements in your field. Adding emerging technologies like TypeScript and cloud platforms would strengthen this further.',
    },
    {
      id: 'se2',
      category: 'Experience',
      explanation:
        'You have 3 years of relevant experience with clear progression. Some descriptions could benefit from quantified achievements to demonstrate impact rather than just responsibilities.',
    },
    {
      id: 'se3',
      category: 'ATS',
      explanation:
        'Your resume uses standard section headings and a clean format that most ATS systems can parse. Minor formatting simplifications could push this score higher.',
    },
    {
      id: 'se4',
      category: 'Formatting',
      explanation:
        'The overall layout is clean and professional. Consistent use of bullet points and spacing makes the resume easy to scan. Some sections could benefit from slightly more whitespace.',
    },
    {
      id: 'se5',
      category: 'Keywords',
      explanation:
        'While you cover foundational skills well, 5 keywords from the target job description are not present. Incorporating these naturally into your experience descriptions would improve your match rate.',
    },
  ],
  hasJobDescription: true,
  jobDescriptionTitle: 'Frontend Developer',
};

// ── Analysis result without JD ───────────────────────────────
export const mockAnalysisNoJD: ResumeAnalysis = {
  ...mockAnalysis,
  id: 'analysis-002',
  hasJobDescription: false,
  jobDescriptionTitle: undefined,
  missingKeywords: [],
  overallScore: 78,
  overallLabel: 'Good Resume',
  overallDescription:
    'Your resume is solid. Adding a target job description would allow us to check keyword alignment.',
};

// ── History Entries ──────────────────────────────────────────
export const mockHistory: HistoryEntry[] = [
  {
    id: 'analysis-001',
    fileName: 'Chinmayi_Resume.pdf',
    date: 'Aug 20, 2026',
    overallScore: 82,
    jobDescription: 'Frontend Developer JD',
    status: 'completed',
  },
  {
    id: 'analysis-002',
    fileName: 'Chinmayi_Resume_v2.pdf',
    date: 'Aug 18, 2026',
    overallScore: 78,
    jobDescription: null,
    status: 'completed',
  },
  {
    id: 'analysis-003',
    fileName: 'Resume_Backend.docx',
    date: 'Aug 15, 2026',
    overallScore: 74,
    jobDescription: 'Backend Engineer',
    status: 'completed',
  },
  {
    id: 'analysis-004',
    fileName: 'FullStack_Resume.pdf',
    date: 'Aug 12, 2026',
    overallScore: 88,
    jobDescription: 'Full Stack Developer',
    status: 'completed',
  },
  {
    id: 'analysis-005',
    fileName: 'Data_Analyst_CV.pdf',
    date: 'Aug 10, 2026',
    overallScore: 69,
    jobDescription: 'Data Analyst',
    status: 'completed',
  },
  {
    id: 'analysis-006',
    fileName: 'Resume_Draft.txt',
    date: 'Aug 8, 2026',
    overallScore: 0,
    jobDescription: null,
    status: 'failed',
  },
];

// ── Recruiter Mock Data ──────────────────────────────────────

const candidateAnalysisBase = (overrides: Partial<ResumeAnalysis>): ResumeAnalysis => ({
  ...mockAnalysis,
  ...overrides,
});

export const mockCandidates: Candidate[] = [
  {
    id: 'candidate-001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@email.com',
    phone: '+91 99876 54321',
    overallScore: 91,
    skillsMatch: 94,
    experienceMatch: 88,
    atsScore: 90,
    topSkills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Docker'],
    status: 'shortlisted',
    fileName: 'Aarav_Sharma_Resume.pdf',
    analysisDate: 'Aug 19, 2026',
    analysis: candidateAnalysisBase({
      id: 'candidate-001',
      fileName: 'Aarav_Sharma_Resume.pdf',
      overallScore: 91,
      overallLabel: 'Excellent Resume',
      overallDescription: 'This candidate has an outstanding resume with excellent alignment to the role.',
      profile: {
        name: 'Aarav Sharma',
        title: 'Senior Frontend Developer',
        yearsOfExperience: 5,
        email: 'aarav.sharma@email.com',
        phone: '+91 99876 54321',
        location: 'Bangalore, India',
        topSkills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Docker'],
      },
      scoreBreakdown: [
        { label: 'Skills Match', score: 94, maxScore: 100, description: 'Exceptional skill alignment.' },
        { label: 'Experience Relevance', score: 88, maxScore: 100, description: 'Highly relevant experience.' },
        { label: 'ATS Compatibility', score: 90, maxScore: 100, description: 'Excellent ATS readiness.' },
        { label: 'Formatting', score: 92, maxScore: 100, description: 'Professional and clean formatting.' },
      ],
      resumeSummary: 'A senior frontend developer with 5 years of experience in building scalable web applications using React, TypeScript, and Node.js. Proven track record of leading teams and delivering high-impact products.',
      missingKeywords: [{ id: 'k1', keyword: 'GraphQL' }],
    }),
  },
  {
    id: 'candidate-002',
    name: 'Priya Patel',
    email: 'priya.patel@email.com',
    phone: '+91 98765 12345',
    overallScore: 85,
    skillsMatch: 88,
    experienceMatch: 82,
    atsScore: 86,
    topSkills: ['React', 'JavaScript', 'CSS', 'Figma', 'REST API'],
    status: 'shortlisted',
    fileName: 'Priya_Patel_Resume.pdf',
    analysisDate: 'Aug 19, 2026',
    analysis: candidateAnalysisBase({
      id: 'candidate-002',
      fileName: 'Priya_Patel_Resume.pdf',
      overallScore: 85,
      overallLabel: 'Strong Resume',
      overallDescription: 'A strong candidate with great design sensibility and solid frontend skills.',
      profile: {
        name: 'Priya Patel',
        title: 'UI Developer',
        yearsOfExperience: 4,
        email: 'priya.patel@email.com',
        phone: '+91 98765 12345',
        location: 'Mumbai, India',
        topSkills: ['React', 'JavaScript', 'CSS', 'Figma', 'REST API'],
      },
      scoreBreakdown: [
        { label: 'Skills Match', score: 88, maxScore: 100, description: 'Strong skill match.' },
        { label: 'Experience Relevance', score: 82, maxScore: 100, description: 'Good experience alignment.' },
        { label: 'ATS Compatibility', score: 86, maxScore: 100, description: 'Well-structured for ATS.' },
        { label: 'Formatting', score: 84, maxScore: 100, description: 'Clean and readable layout.' },
      ],
      resumeSummary: 'A creative UI developer with 4 years of experience building beautiful, responsive interfaces. Strong eye for design with expertise in React and modern CSS.',
    }),
  },
  {
    id: 'candidate-003',
    name: 'Rahul Mehta',
    email: 'rahul.mehta@email.com',
    phone: '+91 87654 32109',
    overallScore: 72,
    skillsMatch: 70,
    experienceMatch: 74,
    atsScore: 71,
    topSkills: ['JavaScript', 'HTML', 'CSS', 'jQuery', 'Bootstrap'],
    status: 'pending',
    fileName: 'Rahul_Mehta_Resume.pdf',
    analysisDate: 'Aug 18, 2026',
    analysis: candidateAnalysisBase({
      id: 'candidate-003',
      fileName: 'Rahul_Mehta_Resume.pdf',
      overallScore: 72,
      overallLabel: 'Average Resume',
      overallDescription: 'This resume meets basic requirements but needs significant improvements.',
      profile: {
        name: 'Rahul Mehta',
        title: 'Web Developer',
        yearsOfExperience: 2,
        email: 'rahul.mehta@email.com',
        phone: '+91 87654 32109',
        location: 'Delhi, India',
        topSkills: ['JavaScript', 'HTML', 'CSS', 'jQuery', 'Bootstrap'],
      },
      scoreBreakdown: [
        { label: 'Skills Match', score: 70, maxScore: 100, description: 'Partial skill alignment.' },
        { label: 'Experience Relevance', score: 74, maxScore: 100, description: 'Some relevant experience.' },
        { label: 'ATS Compatibility', score: 71, maxScore: 100, description: 'Needs ATS optimization.' },
        { label: 'Formatting', score: 73, maxScore: 100, description: 'Layout needs improvement.' },
      ],
      resumeSummary: 'A web developer with 2 years of experience primarily working with JavaScript, jQuery, and Bootstrap. Looking to transition to modern frontend frameworks.',
    }),
  },
  {
    id: 'candidate-004',
    name: 'Ananya Joshi',
    email: 'ananya.joshi@email.com',
    phone: '+91 76543 21098',
    overallScore: 65,
    skillsMatch: 62,
    experienceMatch: 68,
    atsScore: 66,
    topSkills: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL'],
    status: 'rejected',
    fileName: 'Ananya_Joshi_Resume.pdf',
    analysisDate: 'Aug 17, 2026',
    analysis: candidateAnalysisBase({
      id: 'candidate-004',
      fileName: 'Ananya_Joshi_Resume.pdf',
      overallScore: 65,
      overallLabel: 'Below Average',
      overallDescription: 'This resume needs considerable improvement to match the target role requirements.',
      profile: {
        name: 'Ananya Joshi',
        title: 'Junior Developer',
        yearsOfExperience: 1,
        email: 'ananya.joshi@email.com',
        phone: '+91 76543 21098',
        location: 'Hyderabad, India',
        topSkills: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL'],
      },
      scoreBreakdown: [
        { label: 'Skills Match', score: 62, maxScore: 100, description: 'Limited skill alignment.' },
        { label: 'Experience Relevance', score: 68, maxScore: 100, description: 'Entry-level experience.' },
        { label: 'ATS Compatibility', score: 66, maxScore: 100, description: 'Multiple ATS issues.' },
        { label: 'Formatting', score: 64, maxScore: 100, description: 'Formatting needs work.' },
      ],
      resumeSummary: 'A junior developer with 1 year of experience in basic web technologies. Shows potential but needs to develop more specialized frontend skills.',
    }),
  },
];

export const mockRecruiterData: RecruiterData = {
  jobDescription: {
    title: 'Frontend Developer',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'REST API', 'Git', 'Docker', 'AWS'],
    experience: '3-5 years',
    location: 'Bangalore, India (Hybrid)',
    description:
      'We are looking for a skilled Frontend Developer to join our product engineering team. You will be responsible for building and maintaining responsive web applications using React and TypeScript. The ideal candidate has strong experience with modern JavaScript frameworks, state management, and API integration.',
  },
  candidates: mockCandidates,
};
