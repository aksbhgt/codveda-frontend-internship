import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { courses, initialActivity, initialEnrollments, initialProfile } from '../data/courses.js';

const STORAGE_KEY = 'campusflow-demo-v1';
const AppContext = createContext(null);

const freshState = () => ({
  enrollments: { ...initialEnrollments }, // courseId -> lessons completed
  profile: { ...initialProfile },
  activity: initialActivity,
  filters: { category: 'All', enrolledOnly: false }, // Courses page
  notice: null,
});

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.enrollments && saved?.profile && Array.isArray(saved.activity)) {
      return { ...freshState(), ...saved, notice: null };
    }
  } catch {
    // Storage blocked or corrupted: fall back to demo data.
  }
  return freshState();
}

// Adds a feedback message and, optionally, an activity entry.
function withFeedback(state, message, logText) {
  const id = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
  return {
    ...state,
    notice: { id, message },
    activity: logText
      ? [{ id, text: logText, at: Date.now() }, ...state.activity].slice(0, 8)
      : state.activity,
  };
}

function reducer(state, action) {
  const course = courses.find((item) => item.id === action.courseId);

  switch (action.type) {
    case 'ENROLL': {
      if (!course || course.id in state.enrollments) return state;
      const next = { ...state, enrollments: { ...state.enrollments, [course.id]: 0 } };
      return withFeedback(next, `Enrolled in ${course.title}.`, `Enrolled in ${course.title}`);
    }
    case 'DROP': {
      if (!course || !(course.id in state.enrollments)) return state;
      const enrollments = { ...state.enrollments };
      delete enrollments[course.id];
      return withFeedback({ ...state, enrollments }, `Dropped ${course.title}.`, `Dropped ${course.title}`);
    }
    case 'COMPLETE_LESSON': {
      const done = state.enrollments[action.courseId];
      if (!course || done === undefined || done >= course.totalLessons) return state;
      const next = { ...state, enrollments: { ...state.enrollments, [course.id]: done + 1 } };
      const finished = done + 1 === course.totalLessons;
      const text = finished ? `Finished ${course.title}` : `Completed a lesson in ${course.title}`;
      return withFeedback(next, `${text}.`, text);
    }
    case 'SAVE_PROFILE':
      return withFeedback({ ...state, profile: action.profile }, 'Profile saved.', 'Updated your profile');
    case 'RESET':
      return withFeedback(freshState(), 'Demo data restored.');
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.filters } };
    case 'CLEAR_NOTICE':
      return { ...state, notice: null };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    try {
      const { notice, ...persisted } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // The app still works in memory without storage.
    }
  }, [state]);

  useEffect(() => {
    if (!state.notice) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'CLEAR_NOTICE' }), 3500);
    return () => clearTimeout(timer);
  }, [state.notice]);

  const value = useMemo(() => {
    const enrolled = courses
      .filter((course) => course.id in state.enrollments)
      .map((course) => {
        const completed = state.enrollments[course.id];
        return { ...course, completed, percent: Math.round((completed / course.totalLessons) * 100) };
      });

    const stats = {
      enrolled: enrolled.length,
      lessons: enrolled.reduce((sum, c) => sum + c.completed, 0),
      hours: Math.round(enrolled.reduce((sum, c) => sum + c.completed * c.minutesPerLesson, 0) / 60),
      average: enrolled.length
        ? Math.round(enrolled.reduce((sum, c) => sum + c.percent, 0) / enrolled.length)
        : 0,
    };

    return { ...state, enrolled, stats, dispatch };
  }, [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
