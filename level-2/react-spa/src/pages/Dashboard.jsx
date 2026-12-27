import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import CourseCard from '../components/CourseCard.jsx';
import Reveal, { fadeUp, stagger } from '../components/Reveal.jsx';

function timeAgo(timestamp) {
  const minutes = Math.floor((Date.now() - timestamp) / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} hr ago`;
  const days = Math.floor(minutes / 1440);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
}

export default function Dashboard() {
  const { profile, enrolled, stats, activity } = useApp();
  const next = enrolled.filter((c) => c.percent < 100).sort((a, b) => b.percent - a.percent)[0];

  const summary = [
    ['Courses enrolled', stats.enrolled],
    ['Lessons completed', stats.lessons],
    ['Hours studied', stats.hours],
    ['Average progress', `${stats.average}%`],
  ];

  return (
    <>
      <Reveal as="section" className="hero" aria-labelledby="page-title">
        <h1 id="page-title">Welcome back, {profile.name.split(' ')[0]}.</h1>
        <p>
          {next
            ? `You are closest to finishing ${next.title}, with ${next.totalLessons - next.completed} lessons left.`
            : enrolled.length
              ? 'Every enrolled course is complete. Pick up something new.'
              : 'Your timetable is empty. Choose a first course to get started.'}
        </p>
        <Link to="/courses" className="text-link">
          Browse courses <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Reveal>

      <motion.dl
        className="stats"
        aria-label="Summary"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {summary.map(([label, value]) => (
          <motion.div key={label} variants={fadeUp}>
            <dt>{label}</dt>
            <dd className="num">{value}</dd>
          </motion.div>
        ))}
      </motion.dl>

      <div className="dashboard-grid">
        <Reveal as="section" aria-labelledby="enrolled-title" amount={0.1}>
          <h2 id="enrolled-title">Your courses</h2>
          {enrolled.length ? (
            <motion.ul className="course-list" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
              {enrolled.map((course) => (
                <motion.li key={course.id} variants={fadeUp}>
                  <CourseCard course={course} compact />
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <div className="empty">
              <p>You are not enrolled in any course yet.</p>
              <Link to="/courses" className="button">Find a course</Link>
            </div>
          )}
        </Reveal>

        <Reveal as="section" className="activity" aria-labelledby="activity-title" amount={0.1}>
          <h2 id="activity-title">Recent activity</h2>
          {activity.length ? (
            <motion.ol variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
              {activity.map((item) => (
                <motion.li key={item.id} variants={fadeUp}>
                  <p>{item.text}</p>
                  <time dateTime={new Date(item.at).toISOString()}>{timeAgo(item.at)}</time>
                </motion.li>
              ))}
            </motion.ol>
          ) : (
            <p>Nothing yet. Your actions will show up here.</p>
          )}
        </Reveal>
      </div>
    </>
  );
}
