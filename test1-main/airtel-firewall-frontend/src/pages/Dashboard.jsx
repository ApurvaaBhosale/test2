import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import TopNavbar from '../components/TopNavbar';
import StatusBadge from '../components/StatusBadge';
import Stats from '../components/Stats';
import { firewalls as data } from '../data/firewalls';

export default function Dashboard() {
  const [rows, setRows] = useState(data);

  const heal = (i) => {
    const updated = rows.map((fw, index) =>
      index === i ? { ...fw, status: 'Healing' } : fw
    );
    setRows(updated);

    setTimeout(() => {
      const healed = updated.map((fw, index) =>
        index === i ? { ...fw, status: 'Healthy' } : fw
      );
      setRows(healed);
    }, 3000);
  };

  return (
    <div>
      <TopNavbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-6">
          <table className="w-full border border-gray-800 text-sm">
            <thead className="bg-zinc-800">
              <tr>
                <th className="p-2 text-left">Firewall</th>
                <th className="p-2 text-left">Zone</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-left">Ports</th>
                <th className="p-2 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((fw, i) => (
                <tr key={i} className="border-t border-gray-800">
                  <td className="p-2">{fw.name}</td>
                  <td className="p-2">{fw.zone}</td>
                  <td className="p-2">
                    <StatusBadge status={fw.status} />
                  </td>
                  <td className="p-2">{fw.ports}</td>

                  <td className="p-2">
                    {fw.status === 'Rule Missing' && (
                      <button
                        onClick={() => heal(i)}
                        className="text-airtelRed hover:underline"
                      >
                        Auto Heal
                      </button>
                    )}

                    {fw.status === 'Down' && (
                      <button className="text-yellow-400 hover:underline">
                        Recover
                      </button>
                    )}

                    {fw.status === 'Healing' && (
                      <span className="text-blue-400">Running...</span>
                    )}

                    {fw.status === 'Healthy' && (
                      <button className="text-gray-300 hover:underline">
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-10">
            <Stats />
          </div>
        </div>
      </div>
    </div>
  );
}