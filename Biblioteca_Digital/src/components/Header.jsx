import { Button } from '@/components/ui/button'

function Header({ loanCount, onToggleTheme, dark }) {
  return (
    <header>
      <h1>Biblioteca Digital</h1>

      <p>Explore livros e descubra sua próxima leitura.</p>

      {/* Exibe a quantidade atual de empréstimos */}
      <p>Empréstimos: {loanCount}</p>

      <Button onClick={onToggleTheme}>
        {dark ? 'Tema claro' : 'Tema escuro'}
      </Button>
    </header>
  )
}

export default Header