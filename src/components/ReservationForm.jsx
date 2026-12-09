import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

function ReservationForm({ onReserve }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Ao digitar, o erro some
  function handleNameChange(event) {
    setName(event.target.value)
    setError('')
  }

  function handleEmailChange(event) {
    setEmail(event.target.value)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) {
      setError('Digite seu nome para continuar.')
      setSuccess('')
      return
    }
    if (!trimmedEmail) {
      setError('Digite seu e-mail para continuar.')
      setSuccess('')
      return
    }
    const atIndex = trimmedEmail.indexOf('@')
    const dotIndex = trimmedEmail.lastIndexOf('.')
    if (atIndex <= 0 || dotIndex <= atIndex + 1 || dotIndex === trimmedEmail.length - 1) {
      setError('Digite um e-mail válido.')
      setSuccess('')
      return
    }

    onReserve({ name: trimmedName, email: trimmedEmail })
    setName('')
    setEmail('')
    setError('')
    setSuccess('Reserva realizada com sucesso!')
  }

  return (
    <section id="reserva" className="mb-8 rounded-xl border border-[#DCE5D8] bg-[#E7EDE2] p-5 dark:border-[#405744] dark:bg-[#24372A]">
      <h2 className="mb-4 text-xl font-bold text-[#294B35] dark:text-white">
        Reservar livro
      </h2>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="reservation-name"
            className="mb-2 block text-sm font-medium text-[#405744] dark:text-[#DCE8D8]"
          >
            Nome:
          </label>

          <Input
            id="reservation-name"
            value={name}
            onChange={handleNameChange}
            placeholder="Digite seu nome"
            className="w-full border-[#CBD8C6] bg-[#FAFCF8] text-[#294B35] placeholder:text-[#82917D] dark:border-[#506653] dark:bg-[#17251C] dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="reservation-email"
            className="mb-2 block text-sm font-medium text-[#405744] dark:text-[#DCE8D8]"
          >
            E-mail:
          </label>

          <Input
            id="reservation-email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Digite seu e-mail"
            className="w-full border-[#CBD8C6] bg-[#FAFCF8] text-[#294B35] placeholder:text-[#82917D] dark:border-[#506653] dark:bg-[#17251C] dark:text-white"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}

        {success && (
          <p className="text-sm text-green-700 dark:text-green-400">{success}</p>
        )}

        <Button
          type="submit"
          className="w-full bg-[#557A5B] text-white hover:bg-[#3D6248] sm:w-auto"
        >
          Fazer reserva
        </Button>
      </form>
    </section>
  )
}

export default ReservationForm