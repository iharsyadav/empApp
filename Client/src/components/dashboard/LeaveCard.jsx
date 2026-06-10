export default function LeaveCard() {
  return (
    <div className="glass rounded-[40px] p-8">

      <div className="flex items-center justify-between mb-8">

        <h1 className="text-4xl font-bold">
          Leave Requests
        </h1>

        <span className="bg-orange-100 px-4 py-2 rounded-full text-sm">
          3 pending
        </span>
      </div>

      <div className="glass rounded-3xl p-5 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-full bg-yellow-100 flex items-center justify-center font-bold">
            SR
          </div>

          <div>
            <h3 className="font-semibold text-xl">
              Sofia Rossi
            </h3>

            <p className="text-zinc-500">
              Sick Leave
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">

          <button className="w-12 h-12 rounded-full bg-cyan-100">
            ✓
          </button>

          <button className="w-12 h-12 rounded-full bg-red-100">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}