function FilterBar({
  genres,
  selectedGenre,
  onGenreChange,
  searchTerm,
  onSearchChange
}) {
  return (
    <section className="mb-8 rounded-xl border bg-white p-6 shadow-sm dark:bg-zinc-900">
      <h2 className="mb-4 text-lg font-semibold text-zinc-800 dark:text-white">
        Buscar livros
      </h2>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <label
            htmlFor="book-search"
            className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Título ou autor
          </label>

          <input
            id="book-search"
            type="text"
            value={searchTerm}
            onChange={event => onSearchChange(event.target.value)}
            placeholder="Digite o título ou autor"
            className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          />
        </div>

        <div className="sm:w-64">
          <label
            htmlFor="genre-filter"
            className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Gênero
          </label>

          <select
            id="genre-filter"
            value={selectedGenre}
            onChange={event => onGenreChange(event.target.value)}
            className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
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