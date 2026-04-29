export default function StatusBadge({ status }) {
  const map = {
    Healthy: 'bg-green-600',
    Down: 'bg-red-600',
    'Rule Missing': 'bg-yellow-500 text-black',
    Healing: 'bg-blue-600',
    Failed: 'bg-red-900',
  };

  return (
    <span className={`px-3 py-1 text-xs rounded-full ${map[status]}`}>
      {status}
    </span>
  );
}