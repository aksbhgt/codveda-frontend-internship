import BookCard from './BookCard.jsx';

export default function BookGrid({ books }) {
  return (
    <ul className="book-grid">
      {books.map((book, index) => (
        <li key={book.id}>
          <BookCard book={book} priority={index === 0} />
        </li>
      ))}
    </ul>
  );
}
