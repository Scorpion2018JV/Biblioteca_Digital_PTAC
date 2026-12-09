import BookCard from './BookCard'

function BookGrid({
  books,
  loans,
  onBorrow,
  onCheckAvailability,
  checkingBookId,
  availabilityResults
}) {
  return (
    <section id="catalogo" className="mb-8">
      <h2 className="mb-4 text-xl font-bold text-[#294B35] dark:text-white">
        Catálogo de livros
      </h2>

      {books.length === 0 ? (
        <p className="rounded-xl border border-[#DCE5D8] bg-[#E7EDE2] p-6 text-center text-[#557A5B] dark:border-[#405744] dark:bg-[#24372A] dark:text-[#DCE8D8]">
          Nenhum livro encontrado.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {books.map(book => (
            <BookCard
              key={book.id}
              book={book}
              loaned={loans.includes(book.id)}
              onBorrow={onBorrow}
              onCheckAvailability={onCheckAvailability}
              checkingBookId={checkingBookId}
              result={availabilityResults[book.id]}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default BookGrid