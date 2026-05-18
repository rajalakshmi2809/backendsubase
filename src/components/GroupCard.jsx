function GroupCard({ title, icon, summary }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-lg">
      <div className="text-5xl">
        {icon}
      </div>
      <h2 className="font-bold text-2xl mt-3">
        {title}
      </h2>
      <p className="text-gray-500">
        {summary}
      </p>
    </div>
  )
}

export default GroupCard