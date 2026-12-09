import { useState } from 'react'

import Header from './components/Header'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'
import LoanPanel from './components/LoanPanel'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import Footer from './components/Footer'
import { emit } from '@/lib/eventBus'

import { books, genres } from './data/books'

function App() {
  // Estados principais da aplicação
  const [selectedGenre, setSelectedGenre] = useState('Todos')
  const [searchTerm, setSearchTerm] = useState('')
  const [loans, setLoans] = useState([]) // guarda só os ids dos livros emprestados
  const [checkingBookId, setCheckingBookId] = useState(null)
  const [availabilityResults, setAvailabilityResults] = useState({})
  const [dark, setDark] = useState(false)

  // Alterna entre os temas claro e escuro
  function handleToggleTheme() {
    setDark(currentTheme => !currentTheme)
  }

  // Troca o gênero ativo e registra a atividade
  function handleGenreChange(genre) {
    setSelectedGenre(genre)

    emit({
      type: 'filter',
      message: `Filtro aplicado: ${genre}.`
    })
  }

  // Empresta o livro (sem mexer no array original) e avisa o painel
  function handleBorrow(bookId) {
    const selectedBook = books.find(book => book.id === bookId)

    // Livro indisponível ou já emprestado não entra de novo
    if (!selectedBook.available || loans.includes(bookId)) {
      return
    }

    setLoans(currentLoans => [...currentLoans, bookId])

    emit({
      type: 'borrow',
      message: `Livro "${selectedBook.title}" emprestado.`
    })
  }

  // Devolve o livro: remove o id da lista de empréstimos
  function handleReturn(bookId) {
    const returnedBook = books.find(book => book.id === bookId)

    setLoans(currentLoans => currentLoans.filter(id => id !== bookId))

    emit({
      type: 'return',
      message: `Livro "${returnedBook.title}" devolvido.`
    })
  }

  // Avisa o painel depois de uma reserva válida
  function handleReservation(reservation) {
    emit({
      type: 'reservation',
      message: `Reserva realizada por ${reservation.name}.`
    })
  }

  // Simula uma consulta que demora: Promise + setTimeout (macrotask)
  function handleCheckAvailability(bookId) {
    const selectedBook = books.find(book => book.id === bookId)
    const available = selectedBook.available && !loans.includes(bookId)

    setCheckingBookId(bookId)

    new Promise(resolve => {
      setTimeout(() => resolve(available), 1500)
    }).then(isAvailable => {
      const message = isAvailable
        ? 'Disponível para empréstimo'
        : 'Indisponível no momento'

      setAvailabilityResults(currentResults => ({
        ...currentResults,
        [bookId]: message
      }))
      setCheckingBookId(null)

      emit({
        type: 'check',
        message: `Consulta concluída: "${selectedBook.title}".`
      })
    })
  }

  // Livros emprestados, calculados a partir dos ids (não é outro estado)
  const loanedBooks = books.filter(book => loans.includes(book.id))

  // Filtra os livros pelo gênero e pelo título ou autor
  const filteredBooks = books.filter(book => {
    const matchesGenre = selectedGenre === 'Todos' || book.genre === selectedGenre

    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search)

    return matchesGenre && matchesSearch
  })

  // Conta quantos empréstimos existem em cada gênero
  const loansByGenre = genres.map(genre => ({
    genre,
    count: loanedBooks.filter(book => book.genre === genre).length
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
            onGenreChange={handleGenreChange}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <BookGrid
            books={filteredBooks}
            loans={loans}
            onBorrow={handleBorrow}
            onCheckAvailability={handleCheckAvailability}
            checkingBookId={checkingBookId}
            availabilityResults={availabilityResults}
          />

          <LoanPanel
            loans={loanedBooks}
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