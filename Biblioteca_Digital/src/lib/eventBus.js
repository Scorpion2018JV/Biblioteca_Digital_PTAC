// Lista de funções inscritas para receber eventos
let listeners = []

/**
 * Inscreve uma função para receber eventos.
 * @param {Function} listener - Função que receberá os eventos.
 * @returns {Function} Função para cancelar a inscrição.
 */
export function subscribe(listener) {
  listeners = [...listeners, listener]

  return function unsubscribe() {
    listeners = listeners.filter(currentListener => currentListener !== listener)
  }
}

/**
 * Envia um evento para todas as funções inscritas.
 * @param {Object} event - Informações do evento.
 */
export function publish(event) {
  listeners.forEach(listener => listener(event))
}