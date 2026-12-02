import BookCard from './BookCard'

function BookGrid({ books, onBorrow }) {
  return (
    <section>
      <h2>Catálogo de livros</h2>

      {books.map(book => (
        <BookCard
          key={book.id}
          book={book}
          onBorrow={onBorrow}
        />
      ))}
    </section>
  )
}

export default BookGrid