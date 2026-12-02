import { useEffect, useState } from 'react'

import { subscribe } from '@/lib/eventBus'

function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const unsubscribe = subscribe(event => {
      setActivities(currentActivities =>
        [event, ...currentActivities].slice(0, 5)
      )
    })

    return unsubscribe
  }, [])

  return (
    <section>
      <h2>Atividades recentes</h2>

      {activities.length === 0 ? (
        <p>Nenhuma atividade registrada.</p>
      ) : (
        <ul>
          {activities.map((activity, index) => (
            <li key={index}>
              {activity.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ActivityPanel