export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-6xl font-bold">
          CyberwithSom Print Portal
        </h1>

        <p className="text-xl text-gray-400 mt-6 max-w-2xl">
          Fast, Secure & Professional Printing Solution for Cyber Cafes.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl">
            Get Started
          </button>

          <button className="border border-white px-6 py-3 rounded-xl">
            Login
          </button>
        </div>

      </div>
    </main>
  );
}