export default function StatsCard({
  title,
  value,
  growth,
}) {
  return (
    <div className="glass rounded-[35px] p-8">

      <div className="flex justify-between mb-10">

        <div className="w-14 h-14 rounded-full glass" />

        <div className="bg-cyan-100 px-4 py-2 rounded-full text-sm font-semibold">
          {growth}
        </div>
      </div>

      <h1 className="text-6xl font-bold mb-3">
        {value}
      </h1>

      <p className="text-zinc-500">
        {title}
      </p>
    </div>
  );
}