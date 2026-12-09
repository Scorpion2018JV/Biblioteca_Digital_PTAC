import { Button } from '@/components/ui/button'

function Header({ loanCount, loansByGenre, onToggleTheme, dark }) {
  return (
    <header className="mb-8 rounded-2xl bg-[#294B35] p-6 text-white shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Biblioteca Digital
          </h1>

          <p className="mt-1 text-sm text-green-100">
            <span className="hidden sm:inline">
              Explore livros e descubra sua próxima leitura.
            </span>
          </p>
        </div>

        <Button
          onClick={onToggleTheme}
          className="bg-[#E4EDE0] text-[#294B35] hover:bg-[#D4E2D0]"
        >
          {dark ? 'Tema claro' : 'Tema escuro'}
        </Button>
      </div>

      <div className="mt-6 border-t border-white/20 pt-4">
        <p className="font-semibold">
          {`Empréstimos (${loanCount})`}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {loansByGenre.map(item => (
            <div
              key={item.genre}
              className="rounded-lg bg-[#3D6248] px-3 py-2 text-sm text-white"
            >
              {item.genre}: {item.count}
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Header