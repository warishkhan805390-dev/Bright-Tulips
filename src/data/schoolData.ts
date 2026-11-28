export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: 'sports' | 'education' | 'activities';
}

export interface LearningLevel {
  id: string;
  title: string;
  grades: string;
  ageRange: string;
  image: string;
  imageAlt: string;
  summary: string;
  approach: string;
  subjects: string[];
  enrichment: string[];
  classSize: string;
}

export interface StudentTestimonial {
  id: string;
  name: string;
  grade: string;
  program: string;
  rating: number;
  quote: string;
  initials: string;
  avatarTone: string;
}

export interface ValueTile {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  theme: 'globe' | 'care' | 'heritage' | 'excellence' | 'community';
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'campus',
    title: 'Bright Tulips International School',
    subtitle:
      'Inspiring curious minds from Kindergarten through Grade 12 with global academics, athletics, and creative discovery.',
    image: '/src/assets/images/hero_campus_building_1795801767056.jpg',
    imageAlt: 'Bright Tulips International School main campus building and sunlit green courtyard',
    ctaLabel: 'Schedule a Campus Visit',
    ctaHref: '#admissions',
  },
  {
    id: 'commons',
    title: 'Where Inquiry Meets Lifelong Purpose',
    subtitle:
      'Purpose-built science laboratories, collaborative learning commons, and dedicated faculty mentoring every student.',
    image: '/src/assets/images/hero_learning_commons_1795801767134.jpg',
    imageAlt: 'Students collaborating inside the sunlit Bright Tulips library and learning commons',
    ctaLabel: 'Explore Levels of Learning',
    ctaHref: '#academics',
  },
];

export const CORE_PILLARS: PillarItem[] = [
  {
    id: 'sports',
    title: 'Sports Facility',
    description:
      'All-weather athletics track, basketball and tennis courts, indoor gymnasium, and coached team programs that build resilience and teamwork.',
    icon: 'sports',
  },
  {
    id: 'education',
    title: 'Quality Education',
    description:
      'Inquiry-driven international curriculum taught by experienced educators in small classes focused on critical thinking and mastery.',
    icon: 'education',
  },
  {
    id: 'activities',
    title: 'Multifarious Activities',
    description:
      'Robotics, debate, studio arts, instrumental music, and community service clubs giving every learner room to discover their voice.',
    icon: 'activities',
  },
];

export const SCHOOL_METRICS = [
  { label: 'Student–Faculty Ratio', value: '18:1' },
  { label: 'University Placement', value: '100%' },
  { label: 'Co-Curricular Clubs', value: '24+' },
  { label: 'Campus Grades', value: 'K–12' },
];

export const LEARNING_LEVELS: LearningLevel[] = [
  {
    id: 'primary',
    title: 'The Primary School',
    grades: 'Grades 1–5',
    ageRange: 'Ages 6–11',
    image: '/src/assets/images/level_primary_school_1795801768154.jpg',
    imageAlt: 'Primary school learners reading and collaborating at a sunlit round table',
    summary:
      'Foundational literacy, numeracy, and joyful hands-on inquiry in nurturing classrooms designed for young explorers.',
    approach:
      'Students learn through guided discovery, structured reading workshops, tactile mathematics, and outdoor environmental projects that spark genuine curiosity.',
    subjects: [
      'English Language & Storytelling',
      'Foundational Mathematics',
      'Discovery Science & Nature Lab',
      'World Cultures & Geography',
      'Visual Arts, Music & Movement',
    ],
    enrichment: ['Young Readers Circle', 'Junior Gardening Club', 'Rhythm & Choir', 'Swimming Foundations'],
    classSize: 'Max 20 students per homeroom with homeroom co-teacher',
  },

//

 {
  id: 'middle',
  title: 'Young Explorers Program',
  grades: 'Grades 6–8',
  ageRange: 'Ages 11–14',
  image: '/src/assets/images/5.jpg',
  imageAlt: 'Middle school students conducting experiments in a bright science innovation laboratory',
  summary:
    'An engaging educational journey that inspires curiosity, develops creative thinking, strengthens academic foundations, and encourages students to explore new ideas with confidence.',
  approach:
    'Students gain knowledge through interactive lessons, practical experiments, collaborative assignments, creative projects, and real-world learning activities that build independence and teamwork.',
  subjects: [
    'English Language & Communication',
    'Mathematics & Logical Reasoning',
    'Science & Environmental Exploration',
    'History, Geography & Cultural Studies',
    'Computer Technology & Digital Innovation',
  ],
  enrichment: ['Science Discovery Club', 'Young Innovators Program', 'Creative Arts & Public Speaking', 'Sports & Outdoor Activities'],
  classSize: 'Maximum 22 students per class with personalized academic guidance',
},





//
 {
  id: 'middle',
  title: 'Future Leaders Academy',
  grades: 'Grades 6–8',
  ageRange: 'Ages 11–14',
  image: '/src/assets/images/7.jpg',
  imageAlt: 'Young students participating in interactive classroom activities and collaborative creative learning',
  summary:
    'A student-centered learning experience that nurtures intellectual development, strengthens problem-solving abilities, encourages innovation, and builds confidence for lifelong success.',
  approach:
    'Our teaching approach combines engaging classroom discussions, hands-on learning, team-based assignments, creative exploration, and personalized support to help every student discover their strengths.',
  subjects: [
    'English Language & Communication Skills',
    'Mathematics & Analytical Thinking',
    'Science, Technology & Innovation',
    'Social Studies & Cultural Awareness',
    'Computer Applications & Programming',
  ],
  enrichment: ['Innovation & Discovery Club', 'Young Leaders Society', 'Creative Writing & Drama', 'Athletics & Team Sports'],
  classSize: 'Maximum 22 students per class with individual learning support',
},

     {
    id: 'middlee',
    title: 'The Middle School',
    grades: 'Grades 6–8',
    ageRange: 'Ages 11–14',
    image: '/src/assets/images/level_middle_school_1795801767655.jpg',
    imageAlt: 'Middle school students conducting experiments in a bright science innovation laboratory',
    summary:
      'Cross-disciplinary labs, independent research habits, and leadership mentoring that guide early adolescents with confidence.',
    approach:
      'Our middle years connect classroom theory to real-world problem solving through lab investigations, seminar discussions, and collaborative design challenges.',
    subjects: [
      'Literature & Rhetoric',
      'Pre-Algebra & Geometry',
      'Integrated Lab Sciences',
      'Global History & Civics',
      'Computer Science & Robotics',
    ],
    enrichment: ['Model United Nations', 'FIRST Robotics Squad', 'Inter-House Debate', 'Track & Field'],
    classSize: 'Max 22 students per section with dedicated grade advisor',
  },








{
  id: 'middee',
  title: 'Middle Years Academy',
  grades: 'Grades 6–8',
  ageRange: 'Ages 11–14',
  image: '/src/assets/images/2.jpg',
  imageAlt: 'Middle school students collaborating on creative projects in a modern and engaging classroom',
  summary:
    'An engaging educational journey that builds curiosity, strengthens essential skills, encourages creativity, and develops confidence through meaningful learning experiences.',
  approach:
    'Students explore new ideas through interactive lessons, hands-on activities, group projects, classroom discussions, and practical experiences that develop independent thinking and teamwork.',
  subjects: [
    'English Language & Literature',
    'Mathematics & Problem Solving',
    'General Science & Experiments',
    'History, Geography & Civics',
    'Computer Skills & Technology',
  ],
  enrichment: ['Creative Writing Club', 'Science Exploration Club', 'Public Speaking & Debate', 'Sports & Performing Arts'],
  classSize: 'Max 22 students per section with dedicated grade advisor',
},













{
  id: 'secondary',
  title: 'Senior Excellence Program',
  grades: 'Grades 9–12',
  ageRange: 'Ages 14–18',
  image: '/src/assets/images/8.jpg',
  imageAlt: 'Senior students working together in an elegant modern academic classroom with advanced learning facilities',
  summary:
    'A comprehensive senior education program designed to develop academic excellence, leadership abilities, creativity, and the skills needed for successful university and professional careers.',
  approach:
    'Students participate in advanced academic projects, practical research, collaborative learning, career exploration, and personalized mentoring to prepare for higher education and future opportunities.',
  subjects: [
    'English Literature & Communication',
    'Advanced Mathematics & Applied Statistics',
    'Physics, Chemistry & Life Sciences',
    'Business Studies, Economics & Global History',
    'Computer Science, Coding & Artificial Intelligence',
  ],
  enrichment: ['Young Entrepreneurs Club', 'National Science Competitions', 'Student Leadership Program', 'Career & University Preparation'],
  classSize: 'Average 16 students per seminar',
},



 {
  id: 'secondary',
  title: 'Secondary School',
  grades: 'Grades 9–12',
  ageRange: 'Ages 14–18',
  image: '/src/assets/images/3.jpg',
  imageAlt: 'Modern secondary school classroom with comfortable seating, interactive learning spaces, and natural lighting',
  summary:
    'A dynamic learning environment focused on academic excellence, critical thinking, practical knowledge, and preparation for future academic and career opportunities.',
  approach:
    'Students develop independent thinking through collaborative projects, advanced classroom discussions, research activities, and personalized academic guidance that supports their individual goals.',
  subjects: [
    'English Language & Creative Writing',
    'Mathematics, Algebra & Statistics',
    'Physics, Chemistry & Environmental Science',
    'History, Geography & Social Studies',
    'Computer Science & Digital Technology',
  ],
  enrichment: ['Science & Innovation Club', 'Sports & Fitness Programs', 'Student Leadership Council', 'Arts & Cultural Activities'],
  classSize: 'Average 16 students per seminar',
},



];

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    id: 'ananya',
    name: 'Ananya Deshmukh',
    grade: 'Grade 11 · Science & Debate Scholar',
    program: 'Secondary School',
    rating: 5,
    quote:
      'My chemistry and literature teachers pushed me to question assumptions rather than memorize notes. Starting the robotics club here taught me how to lead a team from prototype to regional finals.',
    initials: 'AD',
    avatarTone: 'bg-[#0E2A47] text-white',
  },



  {
    id: 'rohan',
    name: 'Rohan Malhotra',
    grade: 'Grade 8 · House Captain',
    program: 'Middle School',
    rating: 5,
    quote:
      'What makes Bright Tulips special is how approachable every coach and teacher is. Whether we are practicing on the basketball court or preparing for the science fair, you always feel supported.',
    initials: 'RM',
    avatarTone: 'bg-teal-700 text-white',
  },
  {
    id: 'claire',
    name: 'Claire Fernandes',
    grade: 'Grade 12 · Class Valedictorian Nominee',
    program: 'Secondary School',
    rating: 5,
    quote:
      'Over six years at Bright Tulips, the university counseling office and seminar classes helped me build a portfolio I am truly proud of—and friendships from twelve different nationalities.',
    initials: 'CF',
    avatarTone: 'bg-amber-600 text-white',
  },
  {
    id: 'kabir',
    name: 'Kabir & Meera Nair',
    grade: 'Parents · Grade 4 & Grade 7',
    program: 'Primary & Middle School',
    rating: 5,
    quote:
      'Both our children wake up excited for school every morning. The balance between strong academic foundations, outdoor sports, and creative arts has transformed their confidence.',
    initials: 'KN',
    avatarTone: 'bg-slate-700 text-white',
  },
];

export const VALUE_TILES: ValueTile[] = [
  {
    id: 'global',
    title: 'Global Citizenship',
    subtitle: 'Connecting classrooms to the world',
    detail:
      'Students collaborate on cross-cultural exchanges, environmental stewardship drives, and Model UN summits that foster genuine global awareness.',
    theme: 'globe',
  },
  {
    id: 'care',
    title: 'Mutual Care',
    subtitle: 'Peer mentorship & wellbeing',
    detail:
      'Every student belongs to a cross-grade advisory house where older learners mentor younger peers and counselors support emotional wellbeing.',
    theme: 'care',
  },
  {
    id: 'heritage',
    title: 'Cultural Heritage',
    subtitle: 'Respecting roots & languages',
    detail:
      'Annual heritage weeks, multilingual assemblies, and performing arts showcases celebrate the diverse traditions represented across our campus.',
    theme: 'heritage',
  },
  {
    id: 'excellence',
    title: 'Academic Excellence',
    subtitle: 'Discipline, curiosity & integrity',
    detail:
      'Clear learning benchmarks, scholarly olympiads, and constructive faculty feedback encourage students to take pride in steady intellectual growth.',
    theme: 'excellence',
  },
  {
    id: 'community',
    title: 'Inclusive Community',
    subtitle: 'Families & educators united',
    detail:
      'Open parent-teacher partnerships, weekend community showcases, and student-led service initiatives build a welcoming campus for all.',
    theme: 'community',
  },
];

export const SCHOOL_CONTACT = {
  addressLine1: '42 Tulip Crest Avenue, Knowledge Park',
  addressLine2: 'Sector 14, Bengaluru 560102',
  phone: '+91 80 4128 7900',
  email: 'admissions@brighttulips.edu',
  hours: 'Mon – Sat · 8:00 AM – 4:00 PM',
};
