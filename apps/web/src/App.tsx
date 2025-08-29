import { useState } from 'react';
import type { Activity } from '@p6killer/shared';

function App(): JSX.Element {
  const [activities] = useState<Activity[]>([
    { id: '1', name: 'Foundation', duration: 10 },
    { id: '2', name: 'Framing', duration: 14 },
    { id: '3', name: 'Roofing', duration: 7 },
  ]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>CPM App</h1>
      <p>Modern construction scheduling with Critical Path Method</p>
      
      <h2>Sample Activities</h2>
      <ul>
        {activities.map(activity => (
          <li key={activity.id}>
            {activity.name} - {activity.duration} days
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;