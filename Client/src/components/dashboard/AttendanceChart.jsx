export default function AttendanceChart() {
  const days = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  return (
    <div className="glass rounded-[40px] p-8 h-full">

      <h1 className="text-4xl font-bold mb-2">
        Attendance Overview
      </h1>

      <p className="text-zinc-500 mb-12">
        Weekly presence vs absence
      </p>

      <div className="flex items-end justify-between h-[350px]">

        {days.map((day, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-4"
          >

            <div className="relative h-[250px] w-[50px] rounded-full bg-cyan-100 overflow-hidden">

              <div
                className="absolute bottom-0 w-full rounded-full bg-gradient-to-b from-yellow-300 to-orange-400"
                style={{
                  height: `${
                    Math.random() * 90 + 40
                  }%`,
                }}
              />
            </div>

            <span className="font-medium">
              {day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}