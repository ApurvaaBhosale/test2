export default function TopNavbar() {
  return (
    <div className="w-full bg-zinc-800 px-6 py-3 flex justify-between items-center border-b border-gray-700">
      
      <h1 className="text-lg font-semibold">
        Firewall Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-400">
          Admin
        </span>

        <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
      </div>
    </div>
  );
}