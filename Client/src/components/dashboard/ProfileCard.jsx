export default function ProfileCard() {
  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );

  return (
    <div className="glass rounded-[40px] p-8">

      <div className="flex items-center gap-5 mb-8">

        <div className="w-20 h-20 rounded-3xl bg-yellow-100 flex items-center justify-center text-3xl font-bold">
          {user?.name?.charAt(0)}
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {user?.name}
          </h1>

          <p className="text-zinc-500">
            HR Director
          </p>
        </div>
      </div>

      <button className="w-full py-5 rounded-full bg-gradient-to-r from-orange-400 to-yellow-300 text-white font-semibold text-lg">
        Clock out
      </button>
    </div>
  );
}