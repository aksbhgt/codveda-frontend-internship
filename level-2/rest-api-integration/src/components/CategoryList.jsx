import { Link } from 'react-router-dom';

export const CATEGORIES = [
  'Fiction', 'Science', 'Technology', 'History', 'Philosophy', 'Biography', 'Fantasy', 'Mystery',
];

export default function CategoryList({ active }) {
  return (
    <ul className="categories">
      {CATEGORIES.map((name) => {
        const slug = name.toLowerCase();
        return (
          <li key={slug}>
            <Link to={`/categories?subject=${slug}`} aria-current={active === slug ? 'true' : undefined}>
              {name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
