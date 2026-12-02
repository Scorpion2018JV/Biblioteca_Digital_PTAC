import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

function ReservationForm({ onReserve }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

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

    // Verifica se existe texto antes e depois do @ e do ponto
    if (
      atIndex <= 0 ||
      dotIndex <= atIndex + 1 ||
      dotIndex === trimmedEmail.length - 1
    ) {
      setError('Digite um e-mail válido.')
      setSuccess('')
      return
    }

    onReserve({
      name: trimmedName,
      email: trimmedEmail
    })

    setName('')
    setEmail('')
    setError('')
    setSuccess('Reserva realizada com sucesso!')
  }

  return (
    <section>
      <h2>Reservar livro</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="reservation-name">Nome:</label>
          <Input
            id="reservation-name"
            value={name}
            onChange={event => {
              setName(event.target.value)
              setSuccess('')
            }}
            placeholder="Digite seu nome"
          />
        </div>

        <div>
          <label htmlFor="reservation-email">E-mail:</label>
          <Input
            id="reservation-email"
            type="email"
            value={email}
            onChange={event => {
              setEmail(event.target.value)
              setSuccess('')
            }}
            placeholder="Digite seu e-mail"
          />
        </div>

        {error && <p>{error}</p>}
        {success && <p>{success}</p>}

        <Button type="submit">
          Fazer reserva
        </Button>
      </form>
    </section>
  )
}

export default ReservationForm