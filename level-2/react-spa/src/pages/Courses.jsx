import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import CourseCard from '../components/CourseCard.jsx';
import Reveal, { fadeUp, stagger } from '../components/Reveal.jsx';
import { categories, courses } from '../data/courses.js';

export default function Courses() {
  const { enrollments, filters, dispatch } = useApp();
  const { category, enrolledOnly } = filters;
  const setFilters = (changes) => dispatch({ type: 'SET_FILTERS', filters: changes });

  const visible = courses.filter(
    (course) =>
      (category === 'All' || course.category === category) && (!enrolledOnly || course.id in enrollments),
  );

  return (
    <>
      <Reveal as="section" className="page-heading" aria-labelledby="page-title">
        <h1 id="page-title">Courses</h1>
        <p>A sample catalogue. Enroll, then mark lessons as you finish them.</p>
      </Reveal>

      <Reveal className="filters" amount={0.1}>
        <div role="group" aria-label="Filter by category" className="segments">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setFilters({ category: item })}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={enrolledOnly} onChange={(e) => setFilters({ enrolledOnly: e.target.checked })} />
          Enrolled only
        </label>
      </Reveal>

      <p className="meta" role="status">
        Showing {visible.length} of {courses.length} courses
      </p>

      <h2 className="sr-only">Course list</h2>
      {visible.length ? (
        <motion.ul className="course-list" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}>
          {visible.map((course) => (
            <motion.li key={course.id} variants={fadeUp}>
              <CourseCard course={course} />
            </motion.li>
          ))}
        </motion.ul>
      ) : (
        <div className="empty">
          <p>No enrolled courses match this filter.</p>
          <button type="button" className="button" onClick={() => setFilters({ category: 'All', enrolledOnly: false })}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
