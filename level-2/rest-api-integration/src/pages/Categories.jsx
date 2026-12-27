import { useSearchParams } from 'react-router-dom';
import BookResults from '../components/BookResults.jsx';
import CategoryList, { CATEGORIES } from '../components/CategoryList.jsx';
import { searchBySubject } from '../services/bookApi.js';

export default function Categories() {
  const [params] = useSearchParams();
  const requested = params.get('subject')?.toLowerCase();
  const name = CATEGORIES.find((item) => item.toLowerCase() === requested) ?? CATEGORIES[0];
  const subject = name.toLowerCase();

  return (
    <div className="container section">
      <h1>Categories</h1>
      <CategoryList active={subject} />
      <h2>{name}</h2>
      <BookResults
        requestKey={`subject:${subject}`}
        fetcher={(signal) => searchBySubject(subject, signal)}
        emptyMessage={`Open Library returned no books for ${name}. Try another category.`}
      />
    </div>
  );
}
