import { User, Company, Module, Lesson, StudentProgress, Review } from './types';

// Companies - Real-sounding enterprise companies
export const mockCompanies: Company[] = [
  { id: 'c1', name: 'Deloitte', logo: '/logos/deloitte.svg', status: 'active', studentCount: 45 },
  { id: 'c2', name: 'McKinsey & Company', logo: '/logos/mckinsey.svg', status: 'active', studentCount: 32 },
  { id: 'c3', name: 'Accenture', logo: '/logos/accenture.svg', status: 'active', studentCount: 28 },
  { id: 'c4', name: 'PwC', logo: '/logos/pwc.svg', status: 'active', studentCount: 38 },
  { id: 'c5', name: 'KPMG', logo: '/logos/kpmg.svg', status: 'active', studentCount: 25 },
  { id: 'c6', name: 'EY', logo: '/logos/ey.svg', status: 'active', studentCount: 22 },
  { id: 'c7', name: 'Boston Consulting Group', logo: '/logos/bcg.svg', status: 'active', studentCount: 18 },
  { id: 'c8', name: 'Bain & Company', logo: '/logos/bain.svg', status: 'paused', studentCount: 12 },
];

// Users (Students + Admins)
export const mockUsers: User[] = [
  // Admins
  { id: 'admin1', email: 'admin@demo.com', name: 'Darren Bekker', role: 'admin', status: 'active', createdAt: new Date('2024-01-01'), lastLoginAt: new Date('2024-12-28') },
  { id: 'admin2', email: 'instructor@demo.com', name: 'Sarah Mitchell', role: 'admin', status: 'active', createdAt: new Date('2024-01-15'), lastLoginAt: new Date('2024-12-27') },
  // Students - Deloitte
  { id: 's1', email: 'student@demo.com', name: 'James Mitchell', role: 'student', companyId: 'c1', status: 'active', createdAt: new Date('2024-03-01'), lastLoginAt: new Date('2024-12-28') },
  { id: 's2', email: 'emma.watson@deloitte.com', name: 'Emma Watson', role: 'student', companyId: 'c1', status: 'active', createdAt: new Date('2024-03-05'), lastLoginAt: new Date('2024-12-27') },
  { id: 's3', email: 'david.kim@deloitte.com', name: 'David Kim', role: 'student', companyId: 'c1', status: 'active', createdAt: new Date('2024-03-10'), lastLoginAt: new Date('2024-12-26') },
  { id: 's4', email: 'sophia.martinez@deloitte.com', name: 'Sophia Martinez', role: 'student', companyId: 'c1', status: 'active', createdAt: new Date('2024-03-15'), lastLoginAt: new Date('2024-12-25') },
  { id: 's5', email: 'william.chen@deloitte.com', name: 'William Chen', role: 'student', companyId: 'c1', status: 'active', createdAt: new Date('2024-04-01'), lastLoginAt: new Date('2024-12-24') },
  // Students - McKinsey
  { id: 's6', email: 'olivia.johnson@mckinsey.com', name: 'Olivia Johnson', role: 'student', companyId: 'c2', status: 'active', createdAt: new Date('2024-04-10'), lastLoginAt: new Date('2024-12-28') },
  { id: 's7', email: 'alexander.brown@mckinsey.com', name: 'Alexander Brown', role: 'student', companyId: 'c2', status: 'active', createdAt: new Date('2024-04-15'), lastLoginAt: new Date('2024-12-27') },
  { id: 's8', email: 'isabella.davis@mckinsey.com', name: 'Isabella Davis', role: 'student', companyId: 'c2', status: 'active', createdAt: new Date('2024-05-01'), lastLoginAt: new Date('2024-12-26') },
  // Students - Accenture
  { id: 's9', email: 'ethan.wilson@accenture.com', name: 'Ethan Wilson', role: 'student', companyId: 'c3', status: 'active', createdAt: new Date('2024-05-10'), lastLoginAt: new Date('2024-12-28') },
  { id: 's10', email: 'ava.taylor@accenture.com', name: 'Ava Taylor', role: 'student', companyId: 'c3', status: 'active', createdAt: new Date('2024-05-15'), lastLoginAt: new Date('2024-12-27') },
  { id: 's11', email: 'noah.anderson@accenture.com', name: 'Noah Anderson', role: 'student', companyId: 'c3', status: 'active', createdAt: new Date('2024-06-01'), lastLoginAt: new Date('2024-12-26') },
  // Students - PwC
  { id: 's12', email: 'mia.thomas@pwc.com', name: 'Mia Thomas', role: 'student', companyId: 'c4', status: 'active', createdAt: new Date('2024-06-10'), lastLoginAt: new Date('2024-12-28') },
  { id: 's13', email: 'lucas.jackson@pwc.com', name: 'Lucas Jackson', role: 'student', companyId: 'c4', status: 'active', createdAt: new Date('2024-06-15'), lastLoginAt: new Date('2024-12-27') },
  { id: 's14', email: 'charlotte.white@pwc.com', name: 'Charlotte White', role: 'student', companyId: 'c4', status: 'active', createdAt: new Date('2024-07-01'), lastLoginAt: new Date('2024-12-26') },
  // Students - KPMG
  { id: 's15', email: 'benjamin.harris@kpmg.com', name: 'Benjamin Harris', role: 'student', companyId: 'c5', status: 'active', createdAt: new Date('2024-07-10'), lastLoginAt: new Date('2024-12-28') },
  { id: 's16', email: 'amelia.clark@kpmg.com', name: 'Amelia Clark', role: 'student', companyId: 'c5', status: 'active', createdAt: new Date('2024-07-15'), lastLoginAt: new Date('2024-12-27') },
  // Students - EY
  { id: 's17', email: 'henry.lewis@ey.com', name: 'Henry Lewis', role: 'student', companyId: 'c6', status: 'active', createdAt: new Date('2024-08-01'), lastLoginAt: new Date('2024-12-28') },
  { id: 's18', email: 'evelyn.robinson@ey.com', name: 'Evelyn Robinson', role: 'student', companyId: 'c6', status: 'active', createdAt: new Date('2024-08-10'), lastLoginAt: new Date('2024-12-27') },
  // Students - BCG
  { id: 's19', email: 'sebastian.walker@bcg.com', name: 'Sebastian Walker', role: 'student', companyId: 'c7', status: 'active', createdAt: new Date('2024-08-15'), lastLoginAt: new Date('2024-12-28') },
  { id: 's20', email: 'harper.hall@bcg.com', name: 'Harper Hall', role: 'student', companyId: 'c7', status: 'active', createdAt: new Date('2024-09-01'), lastLoginAt: new Date('2024-12-27') },
  // Students - Bain (paused)
  { id: 's21', email: 'jack.allen@bain.com', name: 'Jack Allen', role: 'student', companyId: 'c8', status: 'paused', createdAt: new Date('2024-09-10'), lastLoginAt: new Date('2024-11-01') },
  { id: 's22', email: 'scarlett.young@bain.com', name: 'Scarlett Young', role: 'student', companyId: 'c8', status: 'paused', createdAt: new Date('2024-09-15'), lastLoginAt: new Date('2024-11-05') },
];

// Modules - AI Literacy Course
export const mockModules: Module[] = [
  { id: 'm1', title: 'AI Foundations', description: 'Understand what AI is, how it works, and its impact on business. Build a solid foundation before exploring practical applications.', order: 1, enabled: true, thumbnailUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop' },
  { id: 'm2', title: 'Generative AI & LLMs', description: 'Master ChatGPT, Claude, and other large language models. Learn prompt engineering and practical use cases for your work.', order: 2, enabled: true, thumbnailUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=450&fit=crop' },
  { id: 'm3', title: 'AI for Business Strategy', description: 'Apply AI thinking to business problems. Identify opportunities, assess risks, and build AI-powered solutions.', order: 3, enabled: true, thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop' },
  { id: 'm4', title: 'AI Ethics & Governance', description: 'Navigate the ethical landscape of AI. Understand bias, privacy, and responsible AI deployment in enterprise settings.', order: 4, enabled: true, thumbnailUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=450&fit=crop' },
];

// Lessons - AI Literacy Course Content
export const mockLessons: Lesson[] = [
  // Module 1 - AI Foundations
  { id: 'l1', moduleId: 'm1', title: 'What is Artificial Intelligence?', description: 'Demystify AI: from rule-based systems to machine learning. Understand the terminology that matters.', order: 1, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 720, documents: [{ id: 'd1', lessonId: 'l1', title: 'AI Glossary & Key Terms', type: 'pdf', url: '/docs/ai-glossary.pdf' }], reviewsEnabled: true, requireComments: false },
  { id: 'l2', moduleId: 'm1', title: 'Machine Learning Explained', description: 'How machines learn from data. Supervised, unsupervised, and reinforcement learning made simple.', order: 2, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 900, documents: [{ id: 'd2', lessonId: 'l2', title: 'ML Types Cheat Sheet', type: 'pdf', url: '/docs/ml-types.pdf' }], reviewsEnabled: true, requireComments: false },
  { id: 'l3', moduleId: 'm1', title: 'The AI Landscape Today', description: 'Current state of AI: key players, breakthrough technologies, and where the industry is heading.', order: 3, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 840, documents: [{ id: 'd3', lessonId: 'l3', title: 'AI Industry Map 2024', type: 'pdf', url: '/docs/ai-landscape.pdf' }], reviewsEnabled: true, requireComments: true },
  // Module 2 - Generative AI & LLMs
  { id: 'l4', moduleId: 'm2', title: 'Understanding Large Language Models', description: 'How GPT, Claude, and other LLMs work under the hood. Tokens, context windows, and model capabilities.', order: 1, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 1080, documents: [{ id: 'd4', lessonId: 'l4', title: 'LLM Comparison Guide', type: 'pdf', url: '/docs/llm-comparison.pdf' }], reviewsEnabled: true, requireComments: false },
  { id: 'l5', moduleId: 'm2', title: 'Prompt Engineering Masterclass', description: 'Write prompts that get results. Techniques for clarity, specificity, and consistent outputs.', order: 2, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 1200, documents: [{ id: 'd5', lessonId: 'l5', title: 'Prompt Templates Library', type: 'pdf', url: '/docs/prompt-templates.pdf' }], reviewsEnabled: true, requireComments: false },
  { id: 'l6', moduleId: 'm2', title: 'AI Tools for Productivity', description: 'Hands-on with AI assistants, writing tools, and automation. Transform your daily workflow.', order: 3, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 960, documents: [{ id: 'd6', lessonId: 'l6', title: 'AI Tools Directory', type: 'pdf', url: '/docs/ai-tools.pdf' }], reviewsEnabled: true, requireComments: false },
  // Module 3 - AI for Business Strategy
  { id: 'l7', moduleId: 'm3', title: 'Identifying AI Opportunities', description: 'Framework for spotting AI use cases in your organization. Where AI adds value vs. where it doesn\'t.', order: 1, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 1020, documents: [{ id: 'd7', lessonId: 'l7', title: 'AI Opportunity Canvas', type: 'pdf', url: '/docs/ai-canvas.pdf' }], reviewsEnabled: true, requireComments: true },
  { id: 'l8', moduleId: 'm3', title: 'Building the Business Case', description: 'ROI analysis, stakeholder buy-in, and presenting AI initiatives to leadership.', order: 2, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 1140, documents: [{ id: 'd8', lessonId: 'l8', title: 'AI Business Case Template', type: 'slides', url: '/docs/business-case.pptx' }], reviewsEnabled: true, requireComments: false },
  { id: 'l9', moduleId: 'm3', title: 'AI Implementation Roadmap', description: 'From pilot to production. Managing AI projects, vendor selection, and scaling success.', order: 3, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 1080, documents: [{ id: 'd9', lessonId: 'l9', title: 'Implementation Checklist', type: 'pdf', url: '/docs/implementation.pdf' }], reviewsEnabled: true, requireComments: false },
  // Module 4 - AI Ethics & Governance
  { id: 'l10', moduleId: 'm4', title: 'AI Bias & Fairness', description: 'Understanding algorithmic bias. How to identify, measure, and mitigate unfair AI outcomes.', order: 1, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 900, documents: [{ id: 'd10', lessonId: 'l10', title: 'Bias Detection Framework', type: 'pdf', url: '/docs/bias-framework.pdf' }], reviewsEnabled: true, requireComments: false },
  { id: 'l11', moduleId: 'm4', title: 'Data Privacy & AI', description: 'GDPR, CCPA, and AI. Protecting customer data while leveraging AI capabilities.', order: 2, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 960, documents: [{ id: 'd11', lessonId: 'l11', title: 'AI Privacy Compliance Guide', type: 'pdf', url: '/docs/privacy-guide.pdf' }], reviewsEnabled: true, requireComments: true },
  { id: 'l12', moduleId: 'm4', title: 'Responsible AI in Practice', description: 'Building AI governance frameworks. Policies, oversight, and creating an ethical AI culture.', order: 3, enabled: true, videoUrl: '/videos/sample.mp4', videoDuration: 1020, documents: [{ id: 'd12', lessonId: 'l12', title: 'AI Governance Playbook', type: 'pdf', url: '/docs/governance.pdf' }], reviewsEnabled: true, requireComments: true },
];

// Student Progress - More realistic distribution
export const mockProgress: StudentProgress[] = [
  // James Mitchell (s1) - completed module 1, halfway through module 2
  { lessonId: 'l1', studentId: 's1', completed: true, videoPosition: 720, completedAt: new Date('2024-12-01') },
  { lessonId: 'l2', studentId: 's1', completed: true, videoPosition: 900, completedAt: new Date('2024-12-05') },
  { lessonId: 'l3', studentId: 's1', completed: true, videoPosition: 840, completedAt: new Date('2024-12-10') },
  { lessonId: 'l4', studentId: 's1', completed: true, videoPosition: 1080, completedAt: new Date('2024-12-15') },
  { lessonId: 'l5', studentId: 's1', completed: false, videoPosition: 600, completedAt: undefined },
  // Emma Watson (s2) - completed all modules
  { lessonId: 'l1', studentId: 's2', completed: true, videoPosition: 720, completedAt: new Date('2024-11-01') },
  { lessonId: 'l2', studentId: 's2', completed: true, videoPosition: 900, completedAt: new Date('2024-11-05') },
  { lessonId: 'l3', studentId: 's2', completed: true, videoPosition: 840, completedAt: new Date('2024-11-10') },
  { lessonId: 'l4', studentId: 's2', completed: true, videoPosition: 1080, completedAt: new Date('2024-11-15') },
  { lessonId: 'l5', studentId: 's2', completed: true, videoPosition: 1200, completedAt: new Date('2024-11-20') },
  { lessonId: 'l6', studentId: 's2', completed: true, videoPosition: 960, completedAt: new Date('2024-11-25') },
  { lessonId: 'l7', studentId: 's2', completed: true, videoPosition: 1020, completedAt: new Date('2024-12-01') },
  { lessonId: 'l8', studentId: 's2', completed: true, videoPosition: 1140, completedAt: new Date('2024-12-05') },
  { lessonId: 'l9', studentId: 's2', completed: true, videoPosition: 1080, completedAt: new Date('2024-12-10') },
  { lessonId: 'l10', studentId: 's2', completed: true, videoPosition: 900, completedAt: new Date('2024-12-15') },
  { lessonId: 'l11', studentId: 's2', completed: true, videoPosition: 960, completedAt: new Date('2024-12-20') },
  { lessonId: 'l12', studentId: 's2', completed: true, videoPosition: 1020, completedAt: new Date('2024-12-25') },
  // David Kim (s3) - just started
  { lessonId: 'l1', studentId: 's3', completed: true, videoPosition: 720, completedAt: new Date('2024-12-20') },
  { lessonId: 'l2', studentId: 's3', completed: false, videoPosition: 300, completedAt: undefined },
  // Olivia Johnson (s6) - module 1 complete, starting module 2
  { lessonId: 'l1', studentId: 's6', completed: true, videoPosition: 720, completedAt: new Date('2024-12-10') },
  { lessonId: 'l2', studentId: 's6', completed: true, videoPosition: 900, completedAt: new Date('2024-12-15') },
  { lessonId: 'l3', studentId: 's6', completed: true, videoPosition: 840, completedAt: new Date('2024-12-20') },
  { lessonId: 'l4', studentId: 's6', completed: false, videoPosition: 400, completedAt: undefined },
  // Ethan Wilson (s9) - halfway through course
  { lessonId: 'l1', studentId: 's9', completed: true, videoPosition: 720, completedAt: new Date('2024-12-05') },
  { lessonId: 'l2', studentId: 's9', completed: true, videoPosition: 900, completedAt: new Date('2024-12-10') },
  { lessonId: 'l3', studentId: 's9', completed: true, videoPosition: 840, completedAt: new Date('2024-12-15') },
  { lessonId: 'l4', studentId: 's9', completed: true, videoPosition: 1080, completedAt: new Date('2024-12-18') },
  { lessonId: 'l5', studentId: 's9', completed: true, videoPosition: 1200, completedAt: new Date('2024-12-22') },
  { lessonId: 'l6', studentId: 's9', completed: true, videoPosition: 960, completedAt: new Date('2024-12-25') },
  { lessonId: 'l7', studentId: 's9', completed: false, videoPosition: 500, completedAt: undefined },
  // Mia Thomas (s12) - completed modules 1-3
  { lessonId: 'l1', studentId: 's12', completed: true, videoPosition: 720, completedAt: new Date('2024-11-20') },
  { lessonId: 'l2', studentId: 's12', completed: true, videoPosition: 900, completedAt: new Date('2024-11-25') },
  { lessonId: 'l3', studentId: 's12', completed: true, videoPosition: 840, completedAt: new Date('2024-12-01') },
  { lessonId: 'l4', studentId: 's12', completed: true, videoPosition: 1080, completedAt: new Date('2024-12-05') },
  { lessonId: 'l5', studentId: 's12', completed: true, videoPosition: 1200, completedAt: new Date('2024-12-10') },
  { lessonId: 'l6', studentId: 's12', completed: true, videoPosition: 960, completedAt: new Date('2024-12-15') },
  { lessonId: 'l7', studentId: 's12', completed: true, videoPosition: 1020, completedAt: new Date('2024-12-18') },
  { lessonId: 'l8', studentId: 's12', completed: true, videoPosition: 1140, completedAt: new Date('2024-12-22') },
  { lessonId: 'l9', studentId: 's12', completed: true, videoPosition: 1080, completedAt: new Date('2024-12-26') },
  { lessonId: 'l10', studentId: 's12', completed: false, videoPosition: 200, completedAt: undefined },
  // Benjamin Harris (s15) - module 1 only
  { lessonId: 'l1', studentId: 's15', completed: true, videoPosition: 720, completedAt: new Date('2024-12-15') },
  { lessonId: 'l2', studentId: 's15', completed: true, videoPosition: 900, completedAt: new Date('2024-12-20') },
  { lessonId: 'l3', studentId: 's15', completed: true, videoPosition: 840, completedAt: new Date('2024-12-25') },
  // Henry Lewis (s17) - completed all
  { lessonId: 'l1', studentId: 's17', completed: true, videoPosition: 720, completedAt: new Date('2024-10-15') },
  { lessonId: 'l2', studentId: 's17', completed: true, videoPosition: 900, completedAt: new Date('2024-10-20') },
  { lessonId: 'l3', studentId: 's17', completed: true, videoPosition: 840, completedAt: new Date('2024-10-25') },
  { lessonId: 'l4', studentId: 's17', completed: true, videoPosition: 1080, completedAt: new Date('2024-11-01') },
  { lessonId: 'l5', studentId: 's17', completed: true, videoPosition: 1200, completedAt: new Date('2024-11-05') },
  { lessonId: 'l6', studentId: 's17', completed: true, videoPosition: 960, completedAt: new Date('2024-11-10') },
  { lessonId: 'l7', studentId: 's17', completed: true, videoPosition: 1020, completedAt: new Date('2024-11-15') },
  { lessonId: 'l8', studentId: 's17', completed: true, videoPosition: 1140, completedAt: new Date('2024-11-20') },
  { lessonId: 'l9', studentId: 's17', completed: true, videoPosition: 1080, completedAt: new Date('2024-11-25') },
  { lessonId: 'l10', studentId: 's17', completed: true, videoPosition: 900, completedAt: new Date('2024-12-01') },
  { lessonId: 'l11', studentId: 's17', completed: true, videoPosition: 960, completedAt: new Date('2024-12-05') },
  { lessonId: 'l12', studentId: 's17', completed: true, videoPosition: 1020, completedAt: new Date('2024-12-10') },
];

// Reviews - Realistic AI course feedback
export const mockReviews: Review[] = [
  { id: 'r1', lessonId: 'l1', studentId: 's2', studentName: 'Emma Watson', rating: 5, comment: 'Finally, an AI course that doesn\'t assume you\'re a developer. The explanations are crystal clear and immediately applicable to my consulting work.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-11-02') },
  { id: 'r2', lessonId: 'l5', studentId: 's2', studentName: 'Emma Watson', rating: 5, comment: 'The prompt engineering section alone is worth the entire course. I\'ve already saved hours on client deliverables using these techniques.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-11-21') },
  { id: 'r3', lessonId: 'l7', studentId: 's2', studentName: 'Emma Watson', rating: 5, comment: 'The AI Opportunity Canvas is now my go-to framework for client workshops. Practical, actionable, and impressive to stakeholders.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-02') },
  { id: 'r4', lessonId: 'l4', studentId: 's6', studentName: 'Olivia Johnson', rating: 5, comment: 'I went from "AI is magic" to actually understanding how LLMs work. This knowledge has transformed how I approach AI projects with clients.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-16') },
  { id: 'r5', lessonId: 'l1', studentId: 's1', studentName: 'James Mitchell', rating: 4, comment: 'Great foundation. I appreciated how it builds from basics without being condescending. Perfect for business professionals.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-02') },
  { id: 'r6', lessonId: 'l5', studentId: 's1', studentName: 'James Mitchell', rating: 5, comment: 'The prompt templates are gold. I use them daily now for everything from email drafting to data analysis.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-16') },
  { id: 'r7', lessonId: 'l3', studentId: 's9', studentName: 'Ethan Wilson', rating: 5, comment: 'The AI landscape overview gave me the vocabulary and context I needed to have meaningful conversations with our tech team.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-16') },
  { id: 'r8', lessonId: 'l6', studentId: 's9', studentName: 'Ethan Wilson', rating: 5, comment: 'Discovered tools I didn\'t know existed. My productivity has genuinely increased since taking this module.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-26') },
  { id: 'r9', lessonId: 'l8', studentId: 's12', studentName: 'Mia Thomas', rating: 5, comment: 'The business case template helped me secure budget for our first AI pilot. Leadership was impressed by the structured approach.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-23') },
  { id: 'r10', lessonId: 'l10', studentId: 's17', studentName: 'Henry Lewis', rating: 5, comment: 'Essential content for anyone deploying AI in enterprise. The bias detection framework is now part of our standard review process.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-02') },
  { id: 'r11', lessonId: 'l12', studentId: 's17', studentName: 'Henry Lewis', rating: 5, comment: 'Completed the full course. This should be mandatory for every business leader. Comprehensive, practical, and immediately useful.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-11') },
  { id: 'r12', lessonId: 'l2', studentId: 's3', studentName: 'David Kim', rating: 4, comment: 'Good explanation of ML concepts. Would love even more real-world examples, but solid foundation overall.', status: 'pending', showOnLanding: false, createdAt: new Date('2024-12-21') },
  { id: 'r13', lessonId: 'l11', studentId: 's12', studentName: 'Mia Thomas', rating: 4, comment: 'Privacy section is thorough. Helped me understand GDPR implications for our AI initiatives.', status: 'pending', showOnLanding: false, createdAt: new Date('2024-12-27') },
  { id: 'r14', lessonId: 'l1', studentId: 's15', studentName: 'Benjamin Harris', rating: 5, comment: 'Perfect starting point. Clear, concise, and sets up the rest of the course beautifully.', status: 'approved', showOnLanding: false, createdAt: new Date('2024-12-16') },
  { id: 'r15', lessonId: 'l12', studentId: 's2', studentName: 'Emma Watson', rating: 5, comment: 'The governance playbook is exactly what we needed. Already implementing the framework at our firm.', status: 'approved', showOnLanding: true, createdAt: new Date('2024-12-26') },
];


// ============ Helper Functions ============

export function getStudentProgress(studentId: string): StudentProgress[] {
  return mockProgress.filter(p => p.studentId === studentId);
}

export function getLessonsByModule(moduleId: string): Lesson[] {
  return mockLessons.filter(l => l.moduleId === moduleId).sort((a, b) => a.order - b.order);
}

export function getModuleProgress(studentId: string, moduleId: string): number {
  const moduleLessons = getLessonsByModule(moduleId);
  if (moduleLessons.length === 0) return 0;
  
  const studentProgressMap = getStudentProgress(studentId);
  const completedCount = moduleLessons.filter(lesson => 
    studentProgressMap.some(p => p.lessonId === lesson.id && p.completed)
  ).length;
  
  return Math.round((completedCount / moduleLessons.length) * 100);
}

export function getOverallProgress(studentId: string): number {
  const totalLessons = mockLessons.filter(l => l.enabled).length;
  if (totalLessons === 0) return 0;
  
  const studentProgressMap = getStudentProgress(studentId);
  const completedCount = studentProgressMap.filter(p => p.completed).length;
  
  return Math.round((completedCount / totalLessons) * 100);
}

export function getReviewsByLesson(lessonId: string): Review[] {
  return mockReviews.filter(r => r.lessonId === lessonId);
}

export function getApprovedLandingReviews(): Review[] {
  return mockReviews.filter(r => r.status === 'approved' && r.showOnLanding);
}

export function getCompanyById(companyId: string): Company | undefined {
  return mockCompanies.find(c => c.id === companyId);
}

export function getUserById(userId: string): User | undefined {
  return mockUsers.find(u => u.id === userId);
}

export function getModuleById(moduleId: string): Module | undefined {
  return mockModules.find(m => m.id === moduleId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return mockLessons.find(l => l.id === lessonId);
}

export function getStudentsByCompany(companyId: string): User[] {
  return mockUsers.filter(u => u.role === 'student' && u.companyId === companyId);
}

export function getPlatformStats() {
  const students = mockUsers.filter(u => u.role === 'student');
  const activeStudents = students.filter(s => s.status === 'active');
  const approvedReviews = mockReviews.filter(r => r.status === 'approved');
  const avgRating = approvedReviews.length > 0 
    ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length 
    : 0;
  
  const totalPossibleCompletions = students.length * mockLessons.length;
  const actualCompletions = mockProgress.filter(p => p.completed).length;
  const completionRate = totalPossibleCompletions > 0 
    ? Math.round((actualCompletions / totalPossibleCompletions) * 100) 
    : 0;
  
  const totalWatchTime = Math.round(mockProgress.reduce((sum, p) => sum + p.videoPosition, 0) / 60);
  
  return {
    totalStudents: students.length,
    activeStudents: activeStudents.length,
    totalCompanies: mockCompanies.filter(c => c.status === 'active').length,
    totalModules: mockModules.length,
    totalLessons: mockLessons.length,
    averageRating: Math.round(avgRating * 10) / 10,
    totalWatchTime,
    completionRate,
  };
}

export function getLessonProgress(studentId: string, lessonId: string): StudentProgress | undefined {
  return mockProgress.find(p => p.studentId === studentId && p.lessonId === lessonId);
}

export function isLessonCompleted(studentId: string, lessonId: string): boolean {
  const progress = getLessonProgress(studentId, lessonId);
  return progress?.completed ?? false;
}

// Auth helper
export function authenticateUser(email: string, password: string): User | null {
  if (email === 'student@demo.com' && password === 'demo123') {
    return mockUsers.find(u => u.id === 's1') || null;
  }
  if (email === 'admin@demo.com' && password === 'admin123') {
    return mockUsers.find(u => u.id === 'admin1') || null;
  }
  return null;
}
