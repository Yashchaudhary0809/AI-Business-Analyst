function DashboardCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${color}20` }}
      >
        {Icon && <Icon size={26} style={{ color }} />}
      </div>

      <div className="flex-1">
        <p className="text-sm text-gray-500 font-medium">
          {title}
        </p>

        <h2 className="text-3xl font-bold text-gray-800 mt-1">
          {value ?? "-"}
        </h2>
      </div>

    </div>
  );
}

export default DashboardCard;