import { useState } from 'react'

import Header from './components/Header'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'
import LoanPanel from './components/LoanPanel'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import { publish } from '@/lib/eventBus'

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

    publish({
      type: 'borrow',
      message: `Livro "${selectedBook.title}" emprestado.`
    })
  }

  function handleReturn(bookId) {
    const returnedBook = loans.find(book => book.id === bookId)

    if (!returnedBook) {
      return
    }

    setLoans(currentLoans =>
      currentLoans.filter(book => book.id !== bookId)
    )

    setBooksAvailability(bookId, true)

    //Publica o evento
    publish({
      type: 'return',
      message: `Livro "${returnedBook.title}" devolvido.`
    })
  }

  function handleReservation(reservation) {
    //Publica o evento
    publish({
      type: 'reservation',
      message: `Reserva realizada por ${reservation.name}.`
    })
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

      <ReservationForm onReserve={handleReservation} />

      <ActivityPanel />
    </main>
  );
}

export default App;