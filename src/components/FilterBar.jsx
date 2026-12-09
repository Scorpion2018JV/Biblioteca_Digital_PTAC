import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

function FilterBar({
  genres,
  selectedGenre,
  onGenreChange,
  searchTerm,
  onSearchChange
}) {
  // "Todos" devolve o catálogo completo
  const allGenres = ['Todos', ...genres]

  return (
    <section className="mb-8 rounded-xl border border-[#DCE5D8] bg-[#E7EDE2] p-5 dark:border-[#405744] dark:bg-[#24372A]">
      <h2 className="mb-4 text-lg font-semibold text-[#294B35] dark:text-white">
        Buscar livros
      </h2>

      <div className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="book-search"
            className="mb-2 block text-sm font-medium text-[#405744] dark:text-[#DCE8D8]"
          >
            Título ou autor
          </label>

          <Input
            id="book-search"
            value={searchTerm}
            onChange={event => onSearchChange(event.target.value)}
            placeholder="Digite o título ou autor do livro"
            className="w-full border-[#CBD8C6] bg-[#FAFCF8] text-[#294B35] placeholder:text-[#82917D] dark:border-[#506653] dark:bg-[#17251C] dark:text-white"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-[#405744] dark:text-[#DCE8D8]">
            Gênero
          </p>

          <div className="flex flex-wrap gap-2">
            {allGenres.map(genre => {
              const isActive = genre === selectedGenre

              return (
                <Button
                  key={genre}
                  aria-pressed={isActive}
                  onClick={() => onGenreChange(genre)}
                  variant={isActive ? 'default' : 'outline'}
                  className={
                    isActive
                      ? 'bg-[#294B35] text-white hover:bg-[#3D6248] dark:bg-[#6B916F] dark:hover:bg-[#557A5B]'
                      : 'border-[#AFC2AA] text-[#405744] hover:bg-[#DCE5D8] dark:border-[#607A62] dark:text-[#DCE8D8] dark:hover:bg-[#344B38]'
                  }
                >
                  {genre}
                </Button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FilterBar