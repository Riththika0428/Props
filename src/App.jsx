import BookList from "./components/BookList";

function App() {
  const books = [
    {
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      description: "A novel set in the American South during the 1930s."
    },
    {
      title: "1984",
      author: "George Orwell",
      description: "A dystopian novel set in a totalitarian regime."
    },
    {
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      description: "A novel depicting the Jazz Age and the American Dream."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020024] via-[#090979] to-[#000428] flex flex-col items-center pt-12">
      <h1 className="text-white text-3xl font-bold mb-10">
        Book List
      </h1>

      <BookList books={books} />
    </div>
  );
}

export default App;
