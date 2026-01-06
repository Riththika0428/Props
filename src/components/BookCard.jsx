function BookCard({ title, author, description }) {
  return (
    <div className="bg-rose-100 p-5 rounded-lg w-64 shadow-md">
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-sm mb-1">
        <span className="font-semibold">Author:</span> {author}
      </p>
      <p className="text-sm text-gray-700">{description}</p>
    </div>
  );
}

export default BookCard;
