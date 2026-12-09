import { Button } from '@/components/ui/button'

function Header({ loanCount, loansByGenre, onToggleTheme, dark }) {
  return (
    <header className="mb-8 rounded-xl border bg-white p-6 shadow-sm dark:bg-zinc-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Biblioteca Digital
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Explore livros e descubra sua próxima leitura.
          </p>
        </div>

        <Button onClick={onToggleTheme}>
          {dark ? 'Tema claro' : 'Tema escuro'}
        </Button>
      </div>

      <div className="mt-6 border-t pt-4 dark:border-zinc-700">
        <p className="font-semibold text-zinc-700 dark:text-zinc-200">
          Empréstimos: {loanCount}
        </p>

        <div className="mt-3 flex flex-wrap gap-3">
          {loansByGenre.map(item => (
            <div
              key={item.genre}
              className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-800 dark:bg-zinc-800 dark:text-blue-300"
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