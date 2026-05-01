export default function Hero() {
  return (
    <section className="w-full flex flex-col items-center justify-center text-center px-6 py-24 bg-gray-50">

      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
        Build your business faster with <br />
        <span className="text-blue-600">SaaSify Platform</span>
      </h1>

      {/* Subtitle */}
      <p className="mt-6 text-gray-600 max-w-2xl">
        A simple, fast and scalable SaaS solution to help you grow your business with modern tools and automation.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Start Free
        </button>

        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          Learn More
        </button>
      </div>

    </section>
  );
}