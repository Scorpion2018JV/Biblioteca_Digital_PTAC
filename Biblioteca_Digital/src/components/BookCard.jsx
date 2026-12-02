import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function BookCard({ book, onBorrow }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{book.title}</CardTitle>
      </CardHeader>

      <CardContent>
        <p>Autor: {book.author}</p>
        <p>Gênero: {book.genre}</p>
        <p>Páginas: {book.pages}</p>

        <p>
          Disponibilidade: {book.available ? 'Disponível' : 'Indisponível'}
        </p>

        <Button
          disabled={!book.available}
          onClick={() => onBorrow(book.id)}
        >
          Emprestar
        </Button>
      </CardContent>
    </Card>
  )
}

export default BookCard