// Mock data for the educational platform
// This simulates the data that would come from a backend API

// Mock users with different roles
export const mockUsers = [
  {
    id: 1,
    email: 'parent@example.com',
    password: 'password123',
    role: 'parent',
    name: 'John Parent',
    childrenIds: [1, 2]
  },
  {
    id: 2,
    email: 'school@example.com',
    password: 'password123',
    role: 'school',
    name: 'Springfield Elementary',
    schoolId: 'school001'
  }
];

// Mock students
export const mockStudents = [
  {
    id: 1,
    name: 'Emma Johnson',
    grade: '5th Grade',
    age: 10,
    parentId: 1,
    schoolId: 'school001',
    avatar: 'https://via.placeholder.com/100x100?text=Emma'
  },
  {
    id: 2,
    name: 'Michael Johnson',
    grade: '3rd Grade',
    age: 8,
    parentId: 1,
    schoolId: 'school001',
    avatar: 'https://via.placeholder.com/100x100?text=Michael'
  }
];

// Mock exam results
export const mockExamResults = [
  {
    id: 1,
    studentId: 1,
    subject: 'Mathematics',
    examName: 'Mid-Term Exam',
    score: 85,
    maxScore: 100,
    grade: 'B+',
    date: '2024-01-15',
    teacher: 'Ms. Smith',
    notes: 'Good performance in algebra, needs improvement in geometry'
  },
  {
    id: 2,
    studentId: 1,
    subject: 'English',
    examName: 'Mid-Term Exam',
    score: 92,
    maxScore: 100,
    grade: 'A-',
    date: '2024-01-16',
    teacher: 'Mr. Brown',
    notes: 'Excellent writing skills'
  },
  {
    id: 3,
    studentId: 1,
    subject: 'Science',
    examName: 'Mid-Term Exam',
    score: 78,
    maxScore: 100,
    grade: 'C+',
    date: '2024-01-17',
    teacher: 'Dr. Wilson',
    notes: 'Good understanding of concepts, needs practice in problem-solving'
  },
  {
    id: 4,
    studentId: 2,
    subject: 'Mathematics',
    examName: 'Mid-Term Exam',
    score: 90,
    maxScore: 100,
    grade: 'A-',
    date: '2024-01-15',
    teacher: 'Ms. Davis',
    notes: 'Excellent performance overall'
  },
  {
    id: 5,
    studentId: 2,
    subject: 'Reading',
    examName: 'Mid-Term Exam',
    score: 88,
    maxScore: 100,
    grade: 'B+',
    date: '2024-01-16',
    teacher: 'Ms. Garcia',
    notes: 'Great reading comprehension'
  }
];

// Mock behavioral evaluations
export const mockBehavioralEvaluations = [
  {
    id: 1,
    studentId: 1,
    date: '2024-01-20',
    teacher: 'Ms. Smith',
    category: 'Classroom Participation',
    rating: 4,
    maxRating: 5,
    comments: 'Emma actively participates in class discussions and shows enthusiasm for learning.'
  },
  {
    id: 2,
    studentId: 1,
    date: '2024-01-20',
    teacher: 'Mr. Brown',
    category: 'Homework Completion',
    rating: 5,
    maxRating: 5,
    comments: 'Always completes homework on time with high quality work.'
  },
  {
    id: 3,
    studentId: 2,
    date: '2024-01-20',
    teacher: 'Ms. Davis',
    category: 'Classroom Participation',
    rating: 3,
    maxRating: 5,
    comments: 'Michael participates but could be more engaged in group activities.'
  }
];

// Mock complaints and notes
export const mockComplaintsAndNotes = [
  {
    id: 1,
    studentId: 1,
    type: 'note',
    date: '2024-01-18',
    teacher: 'Ms. Smith',
    title: 'Excellent Progress',
    content: 'Emma has shown significant improvement in mathematics this month.',
    priority: 'low'
  },
  {
    id: 2,
    studentId: 1,
    type: 'complaint',
    date: '2024-01-10',
    teacher: 'Mr. Brown',
    title: 'Late Assignments',
    content: 'Emma submitted two English assignments late this week.',
    priority: 'medium'
  },
  {
    id: 3,
    studentId: 2,
    type: 'note',
    date: '2024-01-22',
    teacher: 'Ms. Davis',
    title: 'Great Attitude',
    content: 'Michael has been very helpful to classmates during group work.',
    priority: 'low'
  }
];

// Mock student skills and abilities
export const mockStudentSkills = [
  {
    id: 1,
    studentId: 1,
    skill: 'Creative Writing',
    category: 'Academic',
    level: 'Advanced',
    description: 'Shows exceptional talent in creative writing and storytelling'
  },
  {
    id: 2,
    studentId: 1,
    skill: 'Mathematical Problem Solving',
    category: 'Academic',
    level: 'Intermediate',
    description: 'Good at solving complex mathematical problems'
  },
  {
    id: 3,
    studentId: 1,
    skill: 'Leadership',
    category: 'Social',
    level: 'Advanced',
    description: 'Natural leader in group activities and projects'
  },
  {
    id: 4,
    studentId: 2,
    skill: 'Reading Comprehension',
    category: 'Academic',
    level: 'Advanced',
    description: 'Excellent reading speed and comprehension'
  },
  {
    id: 5,
    studentId: 2,
    skill: 'Artistic Ability',
    category: 'Creative',
    level: 'Intermediate',
    description: 'Shows good drawing and coloring skills'
  }
];

// Helper functions to get data by user/student
export const getStudentById = (studentId) => {
  return mockStudents.find(student => student.id === studentId);
};

export const getExamResultsByStudent = (studentId) => {
  return mockExamResults.filter(result => result.studentId === studentId);
};

export const getBehavioralEvaluationsByStudent = (studentId) => {
  return mockBehavioralEvaluations.filter(evaluation => evaluation.studentId === studentId);
};

export const getComplaintsAndNotesByStudent = (studentId) => {
  return mockComplaintsAndNotes.filter(item => item.studentId === studentId);
};

export const getStudentSkillsByStudent = (studentId) => {
  return mockStudentSkills.filter(skill => skill.studentId === studentId);
};

export const getChildrenByParent = (parentId) => {
  return mockStudents.filter(student => student.parentId === parentId);
};
