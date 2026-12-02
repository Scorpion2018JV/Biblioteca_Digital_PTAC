function FilterBar({
  genres,
  selectedGenre,
  onGenreChange,
  searchTerm,
  onSearchChange
}) {
  return (
    <section>
      <div>
        <label htmlFor="book-search">
          Buscar livro:
        </label>

        <input
          id="book-search"
          type="text"
          value={searchTerm}
          onChange={event => onSearchChange(event.target.value)}
          placeholder="Digite o título ou autor"
        />
      </div>

      <div>
        <label htmlFor="genre-filter">
          Filtrar por gênero:
        </label>

        <select
          id="genre-filter"
          value={selectedGenre}
          onChange={event => onGenreChange(event.target.value)}
        >
          <option value="Todos">Todos os gêneros</option>

          {genres.map(genre => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}

export default FilterBar