import { Check, Plus } from 'lucide-react';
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
    <article className="course">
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
          <button type="button" className="button" onClick={() => act('ENROLL')}>
            <Plus size={16} aria-hidden="true" /> Enroll
            <span className="sr-only"> in {course.title}</span>
          </button>
        )}
        {isEnrolled && !isFinished && (
          <button type="button" className="button button-outline" onClick={() => act('COMPLETE_LESSON')}>
            Complete lesson<span className="sr-only"> in {course.title}</span>
          </button>
        )}
        {isFinished && (
          <p className="finished">
            <Check size={16} aria-hidden="true" /> Completed
          </p>
        )}
        {isEnrolled && !compact && (
          <button
            type="button"
            className="link-button"
            onClick={() => {
              if (window.confirm(`Drop ${course.title}? Its progress will be lost.`)) act('DROP');
            }}
          >
            Drop<span className="sr-only"> {course.title}</span>
          </button>
        )}
      </div>
    </article>
  );
}
