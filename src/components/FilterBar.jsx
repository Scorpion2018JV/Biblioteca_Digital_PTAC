function FilterBar({
  genres,
  selectedGenre,
  onGenreChange,
  searchTerm,
  onSearchChange
}) {
  return (
    <section className="mb-8 rounded-xl border border-[#DCE5D8] bg-[#E7EDE2] p-5 dark:border-[#405744] dark:bg-[#24372A]">
      <h2 className="mb-4 text-lg font-semibold text-[#294B35] dark:text-white">
        Buscar livros
      </h2>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <label
            htmlFor="book-search"
            className="mb-2 block text-sm font-medium text-[#405744] dark:text-[#DCE8D8]"
          >
            Título ou autor
          </label>

          <input
            id="book-search"
            type="text"
            value={searchTerm}
            onChange={event => onSearchChange(event.target.value)}
            placeholder="Digite o título ou autor do livro"
            className="w-full rounded-lg border border-[#CBD8C6] bg-[#FAFCF8] px-3 py-2 text-sm text-[#294B35] outline-none placeholder:text-[#82917D] focus:border-[#557A5B] dark:border-[#506653] dark:bg-[#17251C] dark:text-white"
          />
        </div>

        <div className="sm:w-64">
          <label
            htmlFor="genre-filter"
            className="mb-2 block text-sm font-medium text-[#405744] dark:text-[#DCE8D8]"
          >
            Gênero
          </label>

          <select
            id="genre-filter"
            value={selectedGenre}
            onChange={event => onGenreChange(event.target.value)}
            className="w-full rounded-lg border border-[#CBD8C6] bg-[#FAFCF8] px-3 py-2 text-sm text-[#294B35] outline-none focus:border-[#557A5B] dark:border-[#506653] dark:bg-[#17251C] dark:text-white"
          >
            <option value="Todos">Todos os gêneros</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  )
}

export default FilterBar