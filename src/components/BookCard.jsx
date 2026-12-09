import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function BookCard({ book, onBorrow, onCheckAvailability, checking }) {
  return (
    <Card className="flex h-full flex-col border-[#DCE5D8] bg-[#FAFCF8] shadow-sm hover:shadow-md dark:border-[#405744] dark:bg-[#24372A]">
      <CardHeader>
        <CardTitle className="text-lg text-[#294B35] dark:text-white">
          {book.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="space-y-1 text-sm text-[#607260] dark:text-[#DCE8D8]">
          <p>Autor: {book.author}</p>
          <p>Gênero: {book.genre}</p>
          <p>Páginas: {book.pages}</p>

          <p className={book.available ? 'font-medium text-green-700 dark:text-green-400' : 'font-medium text-red-600 dark:text-red-400'}>
            {book.available ? 'Disponível' : 'Indisponível'}
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <Button
            disabled={!book.available}
            onClick={() => onBorrow(book.id)}
            className="w-full bg-[#557A5B] text-white hover:bg-[#3D6248] dark:bg-[#557A5B] dark:hover:bg-[#6B916F]"
          >
            Emprestar
          </Button>

          <Button
            variant="outline"
            disabled={checking}
            onClick={() => onCheckAvailability(book.id)}
            className="w-full border-[#AFC2AA] bg-transparent text-[#405744] hover:bg-[#E7EDE2] dark:border-[#607A62] dark:text-[#DCE8D8] dark:hover:bg-[#344B38]"
          >
            {checking ? 'Consultando...' : 'Consultar disponibilidade'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default BookCard