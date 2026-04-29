import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Stats() {
  return (
    <div className="w-80">
      <Pie
        data={{
          labels: ['Healthy', 'Down', 'Rule Missing', 'Healing'],
          datasets: [
            {
              data: [1, 1, 1, 1],
              backgroundColor: [
                '#16a34a',
                '#dc2626',
                '#eab308',
                '#2563eb',
              ],
            },
          ],
        }}
      />
    </div>
  );
}