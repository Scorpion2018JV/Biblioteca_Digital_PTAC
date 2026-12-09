import { useState } from 'react'

import Header from './components/Header'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'
import LoanPanel from './components/LoanPanel'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import { publish } from '@/lib/eventBus'
import Footer from './components/Footer'

import { books, genres } from './data/books'

function App() {
  // Estados principais da aplicação
  const [currentBooks, setCurrentBooks] = useState(books)
  const [selectedGenre, setSelectedGenre] = useState('Todos')
  const [loans, setLoans] = useState([])
  const [checkingBookId, setCheckingBookId] = useState(null)
  const [dark, setDark] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  // Alterna entre os temas claro e escuro
  function handleToggleTheme() {
    setDark(currentTheme => !currentTheme)
  }

  // Simula uma consulta de disponibilidade com atraso
  function handleCheckAvailability(bookId) {
    setCheckingBookId(bookId)

    return new Promise(resolve => {
      setTimeout(() => {
        const selectedBook = currentBooks.find(book => book.id === bookId)

        resolve(selectedBook ? selectedBook.available : false)
      }, 1500)
    }).then(available => {
      if (available) {
        alert('Este livro está disponível!')
      } else {
        alert('Este livro está indisponível.')
      }

      setCheckingBookId(null)
    })
  }

  // Realiza o empréstimo e publica um evento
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

  // Devolve o livro e registra a atividade
  function handleReturn(bookId) {
    const returnedBook = loans.find(book => book.id === bookId)

    if (!returnedBook) {
      return
    }

    setLoans(currentLoans =>
      currentLoans.filter(book => book.id !== bookId)
    )

    setBooksAvailability(bookId, true)

    publish({
      type: 'return',
      message: `Livro "${returnedBook.title}" devolvido.`
    })
  }

  // Publica o evento após uma reserva válida
  function handleReservation(reservation) {
    publish({
      type: 'reservation',
      message: `Reserva realizada por ${reservation.name}.`
    })
  }

  // Atualiza a disponibilidade sem modificar a lista original
  function setBooksAvailability(bookId, available) {
    setCurrentBooks(currentBooks =>
      currentBooks.map(book =>
        book.id === bookId
          ? { ...book, available }
          : book
      )
    )
  }

  // Filtra os livros pelo gênero e pelo título ou autor
  const filteredBooks = currentBooks.filter(book => {
    const matchesGenre = selectedGenre === 'Todos' || book.genre === selectedGenre

    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      book.title.toLowerCase().includes(search) || book.author.toLowerCase().includes(search)

    return matchesGenre && matchesSearch
  })

  // Conta quantos empréstimos existem em cada gênero
  const loansByGenre = genres.map(genre => ({
    genre,
    count: loans.filter(book => book.genre === genre).length
  }))

  return (
    <main className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#F1F4ED] px-4 py-8 text-[#294B35] dark:bg-[#17251C] dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Header
            loanCount={loans.length}
            dark={dark}
            loansByGenre={loansByGenre}
            onToggleTheme={handleToggleTheme}
          />

          <FilterBar
            genres={genres}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <BookGrid
            books={filteredBooks}
            onBorrow={handleBorrow}
            onCheckAvailability={handleCheckAvailability}
            checkingBookId={checkingBookId}
          />

          <LoanPanel
            loans={loans}
            onReturn={handleReturn}
          />

          <ReservationForm onReserve={handleReservation} />

          {/* Recebe os eventos diretamente pelo Event Bus */}
          <ActivityPanel />
          <Footer />
        </div>
      </div>
    </main>
  )
}

export default App