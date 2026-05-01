export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-10 px-6 mt-10">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">

        {/* Logo / Brand */}
        <div className="text-2xl font-bold">
          SaaSify
        </div>

        {/* Links */}
        <div className="flex gap-6 mt-4 md:mt-0 text-gray-300">
          <a href="#" className="hover:text-white">Home</a>
          <a href="#" className="hover:text-white">Features</a>
          <a href="#" className="hover:text-white">Pricing</a>
          <a href="#" className="hover:text-white">Contact</a>
        </div>

      </div>

      {/* Bottom line */}
      <div className="text-center text-gray-500 mt-8 text-sm">
        © 2026 SaaSify. All rights reserved.
      </div>

    </footer>
  );
}