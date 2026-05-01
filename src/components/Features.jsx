export default function Features() {
  return (
    <section className="w-full py-20 px-6 bg-white">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
        Powerful Features
      </h2>

      <p className="text-center text-gray-500 mt-3">
        Everything you need to grow your business
      </p>

      {/* Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Card 1 */}
        <div className="p-6 shadow-md rounded-xl border hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-600">⚡ Fast</h3>
          <p className="mt-2 text-gray-600">
            Lightning fast performance for better user experience.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 shadow-md rounded-xl border hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-600">🔒 Secure</h3>
          <p className="mt-2 text-gray-600">
            Top-level security to protect your business data.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-6 shadow-md rounded-xl border hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-blue-600">🧠 Easy</h3>
          <p className="mt-2 text-gray-600">
            Simple interface that anyone can use easily.
          </p>
        </div>

      </div>

    </section>
  );
}