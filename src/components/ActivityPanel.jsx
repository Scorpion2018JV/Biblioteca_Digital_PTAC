import { useEffect, useState } from 'react'
import { subscribe } from '@/lib/eventBus'

function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    // Inscreve o componente para receber eventos do Event Bus
    const unsubscribe = subscribe(event => {
      setActivities(currentActivities =>
        [event, ...currentActivities].slice(0, 5)
      )
    })

    // Cancela a inscrição quando o componente é desmontado
    return unsubscribe
  }, [])

  return (
    <section className="mb-8 border-t border-[#CBD8C6] pt-6 dark:border-[#405744]">
      <h2 className="mb-4 text-xl font-bold text-[#294B35] dark:text-white">
        Atividades recentes
      </h2>

      {activities.length === 0 ? (
        <p className="text-sm text-[#607260] dark:text-[#DCE8D8]">
          Nenhuma atividade registrada.
        </p>
      ) : (
        <ul className="space-y-2">
          {activities.map((activity, index) => (
            <li
              key={index}
              className="rounded-lg bg-[#E7EDE2] p-3 text-sm text-[#405744] dark:bg-[#24372A] dark:text-[#DCE8D8]"
            >
              {activity.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ActivityPanel