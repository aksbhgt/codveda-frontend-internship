import { Check, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import ProgressBar from './ProgressBar.jsx';

// `compact` is the shorter Dashboard version without description or drop action.
export default function CourseCard({ course, compact = false }) {
  const { enrollments, dispatch } = useApp();
  const completed = enrollments[course.id];
  const isEnrolled = completed !== undefined;
  const isFinished = completed === course.totalLessons;
  const percent = isEnrolled ? Math.round((completed / course.totalLessons) * 100) : 0;
  const act = (type) => dispatch({ type, courseId: course.id });

  return (
    <motion.article className="course" whileHover={{ y: -2 }} transition={{ duration: 0.18, ease: 'easeOut' }}>
      <p className="course-code num">{course.code}</p>

      <div className="course-body">
        <h3>{course.title}</h3>
        <p className="meta">
          {course.category} · {course.instructor} · {course.totalLessons} lessons
        </p>
        {!compact && <p className="course-description">{course.description}</p>}
        {isEnrolled && (
          <>
            <ProgressBar value={percent} label={`${course.title} progress`} />
            <p className="meta">
              {completed} of {course.totalLessons} lessons done
            </p>
          </>
        )}
      </div>

      <div className="course-actions">
        {!isEnrolled && (
          <motion.button type="button" className="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => act('ENROLL')}>
            <Plus size={16} aria-hidden="true" /> Enroll
            <span className="sr-only"> in {course.title}</span>
          </motion.button>
        )}
        {isEnrolled && !isFinished && (
          <motion.button type="button" className="button button-outline" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => act('COMPLETE_LESSON')}>
            Complete lesson<span className="sr-only"> in {course.title}</span>
          </motion.button>
        )}
        {isFinished && (
          <p className="finished">
            <Check size={16} aria-hidden="true" /> Completed
          </p>
        )}
        {isEnrolled && !compact && (
          <motion.button
            type="button"
            className="link-button"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (window.confirm(`Drop ${course.title}? Its progress will be lost.`)) act('DROP');
            }}
          >
            Drop<span className="sr-only"> {course.title}</span>
          </motion.button>
        )}
      </div>
    </motion.article>
  );
}
