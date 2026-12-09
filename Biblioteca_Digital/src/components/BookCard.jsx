import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function BookCard({ book, onBorrow, onCheckAvailability, checking }) {
  return (
    <Card className="flex h-full flex-col bg-white shadow-sm transition-shadow hover:shadow-md dark:bg-zinc-900">
      <CardHeader>
        <CardTitle className="text-lg text-zinc-800 dark:text-white">
          {book.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <p>Autor: {book.author}</p>
          <p>Gênero: {book.genre}</p>
          <p>Páginas: {book.pages}</p>

          <p className={book.available ? 'font-medium text-green-600' : 'font-medium text-red-500'}>
            {book.available ? 'Disponível' : 'Indisponível'}
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <Button
            disabled={!book.available}
            onClick={() => onBorrow(book.id)}
            className="w-full"
          >
            Emprestar
          </Button>

          <Button
            variant="outline"
            disabled={checking}
            onClick={() => onCheckAvailability(book.id)}
            className="w-full"
          >
            {checking ? 'Consultando...' : 'Consultar disponibilidade'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default BookCard