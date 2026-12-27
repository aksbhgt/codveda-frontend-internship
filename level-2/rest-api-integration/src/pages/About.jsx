export default function About() {
  return (
    <div className="container section prose">
      <p className="label">About</p>
      <h1>A small shelf on a very large library.</h1>
      <p>
        OpenShelf is a student front-end project for finding books. Every title, author and cover comes live from the{' '}
        <a href="https://openlibrary.org/developers/api">Open Library API</a>.
      </p>
      <p>
        Open Library is an open, editable catalogue run by the Internet Archive. Records are contributed by many people,
        so some books are missing covers, descriptions or publication details.
      </p>
    </div>
  );
}
