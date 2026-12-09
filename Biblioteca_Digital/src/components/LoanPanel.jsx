import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function LoanPanel({ loans, onReturn }) {
  return (
    <section className="mb-8 rounded-xl border border-[#DCE5D8] bg-[#E7EDE2] p-5 dark:border-[#405744] dark:bg-[#24372A]">
      <h2 className="mb-4 text-xl font-bold text-[#294B35] dark:text-white">
        Meus empréstimos
      </h2>

      {loans.length === 0 ? (
        <p className="text-sm text-[#607260] dark:text-[#DCE8D8]">
          Você ainda não possui livros emprestados.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {loans.map(book => (
            <Card key={book.id} className="border-[#DCE5D8] bg-[#FAFCF8] dark:border-[#405744] dark:bg-[#17251C]">
              <CardHeader>
                <CardTitle className="text-base text-[#294B35] dark:text-white">
                  {book.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-col gap-3">
                <p className="text-sm text-[#607260] dark:text-[#DCE8D8]">
                  Autor: {book.author}
                </p>

                <Button
                  variant="outline"
                  onClick={() => onReturn(book.id)}
                  className="w-full border-[#AFC2AA] text-[#405744] hover:bg-[#E7EDE2] dark:border-[#607A62] dark:text-[#DCE8D8] dark:hover:bg-[#344B38]"
                >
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