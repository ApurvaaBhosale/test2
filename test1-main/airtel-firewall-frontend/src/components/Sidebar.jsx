export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-zinc-900 text-gray-200 p-4">
      <h2 className="text-xl font-bold mb-6 text-airtelRed">
        Airtel Cloud
      </h2>

      <ul className="space-y-4">
        <li className="hover:text-white cursor-pointer">Dashboard</li>
        <li className="hover:text-white cursor-pointer">Firewalls</li>
        <li className="hover:text-white cursor-pointer">Logs</li>
        <li className="hover:text-white cursor-pointer">Settings</li>
      </ul>
    </div>
  );
}