import { useState } from 'react'

import Header from './components/Header'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'
import LoanPanel from './components/LoanPanel'

import { books, genres } from './data/books'

function App() {
  const [currentBooks, setCurrentBooks] = useState(books)
  const [selectedGenre, setSelectedGenre] = useState('Todos')
  const [loans, setLoans] = useState([])

  function handleBorrow(bookId) {
    const selectedBook = currentBooks.find(book => book.id === bookId)

    if (!selectedBook || !selectedBook.available) {
      return
    }

    setBooksAvailability(bookId, false)

    setLoans(currentLoans => [...currentLoans, selectedBook])
  }

  function handleReturn(bookId) {
    setLoans(currentLoans =>
      currentLoans.filter(book => book.id !== bookId)
    )

    setBooksAvailability(bookId, true)
  }

  function setBooksAvailability(bookId, available) {
    setCurrentBooks(currentBooks =>
      currentBooks.map(book =>
        book.id === bookId
          ? { ...book, available }
          : book
      )
    )
  }

  const filteredBooks = selectedGenre === 'Todos'
    ? currentBooks
    : currentBooks.filter(book => book.genre === selectedGenre)

  return (
    <main>
      <Header
        loanCount={loans.length}
        dark={false}
        onToggleTheme={() => console.log('Alternar tema')}
      />

      <FilterBar
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
      />

      <BookGrid
        books={filteredBooks}
        onBorrow={handleBorrow}
      />

      <LoanPanel
        loans={loans}
        onReturn={handleReturn}
      />
    </main>
  );
}

export default App;