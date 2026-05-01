export default function Pricing() {
  return (
    <section className="w-full py-20 px-6 bg-gray-50">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
        Simple Pricing
      </h2>

      <p className="text-center text-gray-500 mt-3">
        Choose a plan that works for you
      </p>

      {/* Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Basic */}
        <div className="p-8 bg-white border rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold">Basic</h3>
          <p className="text-3xl font-bold mt-4">$0</p>
          <p className="text-gray-500">Free forever</p>

          <button className="mt-6 bg-gray-800 text-white px-6 py-2 rounded-lg">
            Get Started
          </button>
        </div>

        {/* Pro (Highlighted) */}
        <div className="p-8 bg-blue-600 text-white border rounded-xl shadow-lg text-center transform scale-105">
          <h3 className="text-xl font-semibold">Pro ⭐</h3>
          <p className="text-3xl font-bold mt-4">$9</p>
          <p>Per month</p>

          <button className="mt-6 bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold">
            Most Popular
          </button>
        </div>

        {/* Premium */}
        <div className="p-8 bg-white border rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold">Premium</h3>
          <p className="text-3xl font-bold mt-4">$19</p>
          <p className="text-gray-500">Per month</p>

          <button className="mt-6 bg-gray-800 text-white px-6 py-2 rounded-lg">
            Get Started
          </button>
        </div>

      </div>

    </section>
  );
}