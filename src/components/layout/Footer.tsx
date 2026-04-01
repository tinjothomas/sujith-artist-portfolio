import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <Link
          href="/"
          className="text-xl font-serif text-gray-900 mb-6 tracking-tight">
          Sujith Navam
        </Link>
        <div className="flex space-x-6 mb-8">
          <Link
            href="/works"
            className="text-sm text-gray-500 hover:text-black">
            Works
          </Link>
          <Link
            href="/about"
            className="text-sm text-gray-500 hover:text-black">
            About
          </Link>
          <Link
            href="/contact"
            className="text-sm text-gray-500 hover:text-black">
            Contact
          </Link>
        </div>
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Sujith Navam. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
