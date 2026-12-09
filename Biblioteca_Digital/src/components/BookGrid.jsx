import BookCard from './BookCard'

function BookGrid({ books, onBorrow, onCheckAvailability, checkingBookId }) {
  return (
    <section className="mb-8">
      <h2 className="mb-4 text-xl font-bold text-zinc-800 dark:text-white">
        Catálogo de livros
      </h2>

      {books.length === 0 ? (
        <p className="rounded-xl border bg-white p-6 text-center text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
          Nenhum livro encontrado.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {books.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onBorrow={onBorrow}
              onCheckAvailability={onCheckAvailability}
              checking={checkingBookId === book.id}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default BookGrid