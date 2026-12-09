// Lista de funções inscritas para receber eventos
let listeners = []

// Contador usado para dar um id único a cada evento
let nextEventId = 1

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
 * @param {Object} event - Informações do evento (type e message).
 */
export function emit(event) {
  const eventWithId = { id: nextEventId, ...event }
  nextEventId = nextEventId + 1

  listeners.forEach(listener => listener(eventWithId))
}