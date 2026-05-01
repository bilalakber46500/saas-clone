export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between shadow-md bg-white sticky top-0 z-50">
      
      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600">
        SaaSify
      </div>

      {/* Links */}
      <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">Features</li>
        <li className="hover:text-blue-600 cursor-pointer">Pricing</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>

      {/* Button */}
      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
        Get Started
      </button>
    </nav>
  );
}