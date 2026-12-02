import { useState } from 'react'

import Header from './components/Header'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'

import { books, genres } from './data/books'

function App() {
  const [selectedGenre, setSelectedGenre] = useState('Todos')

  function handleBorrow(bookId) {
    console.log('Livro selecionado para empréstimo:', bookId)
  }

  const filteredBooks = selectedGenre === 'Todos'
    ? books
    : books.filter(book => book.genre === selectedGenre)

  return (
    <main>
      <Header
        loanCount={0}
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
    </main>
  );
}

export default App;