// DEMO DATA: sample content only. Nothing here comes from a real institution.

export const courses = [
  { id: 'web-101', code: 'WEB 101', title: 'Modern Web Development', category: 'Development', instructor: 'R. Sen', totalLessons: 24, minutesPerLesson: 45, description: 'Semantic HTML, responsive CSS and component-driven React.' },
  { id: 'dsa-201', code: 'DSA 201', title: 'Data Structures and Algorithms', category: 'Development', instructor: 'A. Mehta', totalLessons: 30, minutesPerLesson: 60, description: 'Arrays to graphs, with the reasoning behind each choice.' },
  { id: 'db-110', code: 'DB 110', title: 'Database Fundamentals', category: 'Data', instructor: 'P. Das', totalLessons: 18, minutesPerLesson: 50, description: 'Relational modelling, SQL queries and normalisation.' },
  { id: 'stat-120', code: 'STA 120', title: 'Statistics for Computing', category: 'Data', instructor: 'N. Roy', totalLessons: 20, minutesPerLesson: 40, description: 'Probability, distributions and reading data honestly.' },
  { id: 'des-105', code: 'DES 105', title: 'Interface Design Basics', category: 'Design', instructor: 'M. Kapoor', totalLessons: 12, minutesPerLesson: 35, description: 'Hierarchy, type, colour and designing for every user.' },
  { id: 'com-100', code: 'COM 100', title: 'Professional Communication', category: 'Skills', instructor: 'S. Thomas', totalLessons: 10, minutesPerLesson: 30, description: 'Clear writing, short presentations and useful feedback.' },
];

export const categories = ['All', ...new Set(courses.map((course) => course.category))];

export const initialEnrollments = { 'web-101': 14, 'db-110': 6, 'des-105': 12 };

export const initialProfile = {
  name: 'Demo Student',
  email: 'student@example.com',
  program: 'BCA',
  year: '2',
  weeklyGoal: 8,
  bio: 'Learning to build things for the web.',
};

const hoursAgo = (hours) => Date.now() - hours * 3_600_000;

export const initialActivity = [
  { id: 'seed-1', text: 'Completed a lesson in Modern Web Development', at: hoursAgo(3) },
  { id: 'seed-2', text: 'Finished Interface Design Basics', at: hoursAgo(27) },
  { id: 'seed-3', text: 'Enrolled in Database Fundamentals', at: hoursAgo(74) },
];
