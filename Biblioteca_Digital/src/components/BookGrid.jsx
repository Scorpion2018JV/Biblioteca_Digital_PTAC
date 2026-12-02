import BookCard from './BookCard'

function BookGrid({
  books,
  onBorrow,
  onCheckAvailability,
  checkingBookId
}) {
  return (
    <section>
      <h2>Catálogo de livros</h2>

      {/* Cria um cartão para cada livro da lista */}
      {books.map(book => (
        <BookCard
          key={book.id}
          book={book}
          onBorrow={onBorrow}
          onCheckAvailability={onCheckAvailability}
          // Identifica se este livro está sendo consultado
          checking={checkingBookId === book.id}
        />
      ))}
    </section>
  )
}

export default BookGrid