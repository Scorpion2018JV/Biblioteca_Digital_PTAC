function FilterBar({ genres, selectedGenre, onGenreChange }) {
  return (
    <section>
      <label htmlFor="genre-filter">
        Filtrar por gênero:
      </label>

      <select
        id="genre-filter"
        value={selectedGenre}
        onChange={event => onGenreChange(event.target.value)}
      >
        <option value="Todos">Todos os gêneros</option>

        {/* Cria uma opção para cada gênero recebido */}
        {genres.map(genre => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </section>
  )
}

export default FilterBar