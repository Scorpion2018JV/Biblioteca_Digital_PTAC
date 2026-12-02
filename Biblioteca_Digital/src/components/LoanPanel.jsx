import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function LoanPanel({ loans, onReturn }) {
  return (
    <section>
      <h2>Meus empréstimos</h2>

      {loans.length === 0 ? (
        <p>Você ainda não possui livros emprestados.</p>
      ) : (
        <div>
          {/* Exibe um cartão para cada livro emprestado */}
          {loans.map(book => (
            <Card key={book.id}>
              <CardHeader>
                <CardTitle>{book.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p>Autor: {book.author}</p>

                <Button onClick={() => onReturn(book.id)}>
                  Devolver
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default LoanPanel