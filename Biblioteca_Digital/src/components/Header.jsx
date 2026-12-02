import { Button } from '@/components/ui/button'

function Header({ loanCount, loansByGenre, onToggleTheme, dark }) {
  return (
    <header>
      <h1>Biblioteca Digital</h1>

      <p>Explore livros e descubra sua próxima leitura.</p>

      {/*Exibe a quantidade total de empréstimos*/}
      <p>Empréstimos: {loanCount}</p>

      <div>
        <h2>Empréstimos por gênero</h2>

        {loansByGenre.map(item => (
          <p key={item.genre}>
            {item.genre}: {item.count}
          </p>
        ))}
      </div>

      <Button onClick={onToggleTheme}>
        {dark ? 'Tema claro' : 'Tema escuro'}
      </Button>
    </header>
  )
}

export default Header