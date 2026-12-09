import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

// Uma cor para a "capa" de cada gênero
const coverColors = {
  Fantasia: 'bg-purple-600',
  Romance: 'bg-rose-600',
  'Ficção científica': 'bg-sky-600',
  Aventura: 'bg-amber-600',
  Mistério: 'bg-slate-600'
}

function BookCard({ book, loaned, onBorrow, onCheckAvailability, checkingBookId, result }) {
  const { id, title, author, genre, pages, available } = book

  const checking = checkingBookId === id
  const canBorrow = available && !loaned

  let status = 'Indisponível'
  if (loaned) {
    status = 'Emprestado'
  } else if (available) {
    status = 'Disponível'
  }

  return (
    <Card className="group flex h-full flex-col border-[#DCE5D8] bg-[#FAFCF8] shadow-sm hover:shadow-md dark:border-[#405744] dark:bg-[#24372A]">
      {/* Capa placeholder: inicial do título, cresce quando o mouse passa no card */}
      <div className="mx-4 overflow-hidden rounded-lg">
        <div
          className={`flex h-28 items-center justify-center text-4xl font-bold text-white transition-transform duration-300 group-hover:scale-110 ${coverColors[genre]}`}
        >
          {title[0]}
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-lg text-[#294B35] dark:text-white">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="space-y-1 text-sm text-[#607260] dark:text-[#DCE8D8]">
          <p>Autor: {author}</p>
          <p>Gênero: {genre}</p>
          <p>Páginas: {pages}</p>

          <p className={canBorrow ? 'font-medium text-green-700 dark:text-green-400' : 'font-medium text-red-600 dark:text-red-400'}>
            {status}
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <Button
            disabled={!canBorrow}
            onClick={() => onBorrow(id)}
            className="w-full bg-[#557A5B] text-white hover:bg-[#3D6248] dark:bg-[#557A5B] dark:hover:bg-[#6B916F]"
          >
            {loaned ? 'Emprestado' : 'Emprestar'}
          </Button>

          <Button
            variant="outline"
            disabled={checkingBookId !== null}
            onClick={() => onCheckAvailability(id)}
            className="w-full border-[#AFC2AA] bg-transparent text-[#405744] hover:bg-[#E7EDE2] dark:border-[#607A62] dark:text-[#DCE8D8] dark:hover:bg-[#344B38]"
          >
            {checking ? 'Consultando...' : 'Consultar disponibilidade'}
          </Button>

          {result && (
            <p className="text-sm font-medium text-[#405744] dark:text-[#DCE8D8]">
              {result}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default BookCard