function Footer() {
  return (
    <footer className="flex flex-col gap-3 border-t border-[#CBD8C6] py-6 text-center text-sm text-[#607260] dark:border-[#405744] dark:text-[#B8C9B5] sm:flex-row sm:items-center sm:justify-between sm:text-left">
      <p className="font-medium">Biblioteca Digital</p>

      <p>Funcionamento: segunda a sexta, das 8h às 18h</p>

      <nav className="flex justify-center gap-4 sm:justify-start">
        <a
          href="#catalogo"
          className="rounded hover:underline focus:underline focus:outline-2 focus:outline-[#557A5B]"
        >
          Catálogo
        </a>

        <a
          href="#reserva"
          className="rounded hover:underline focus:underline focus:outline-2 focus:outline-[#557A5B]"
        >
          Reservas
        </a>
      </nav>
    </footer>
  )
}

export default Footer