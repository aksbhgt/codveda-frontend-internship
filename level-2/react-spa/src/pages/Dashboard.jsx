import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import CourseCard from '../components/CourseCard.jsx';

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
      <section className="hero" aria-labelledby="page-title">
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
      </section>

      <dl className="stats" aria-label="Summary">
        {summary.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="num">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="dashboard-grid">
        <section aria-labelledby="enrolled-title">
          <h2 id="enrolled-title">Your courses</h2>
          {enrolled.length ? (
            <ul className="course-list">
              {enrolled.map((course) => (
                <li key={course.id}>
                  <CourseCard course={course} compact />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p>You are not enrolled in any course yet.</p>
              <Link to="/courses" className="button">Find a course</Link>
            </div>
          )}
        </section>

        <section className="activity" aria-labelledby="activity-title">
          <h2 id="activity-title">Recent activity</h2>
          {activity.length ? (
            <ol>
              {activity.map((item) => (
                <li key={item.id}>
                  <p>{item.text}</p>
                  <time dateTime={new Date(item.at).toISOString()}>{timeAgo(item.at)}</time>
                </li>
              ))}
            </ol>
          ) : (
            <p>Nothing yet. Your actions will show up here.</p>
          )}
        </section>
      </div>
    </>
  );
}
