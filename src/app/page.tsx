import Link from "next/link";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-300 to-pink-200 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-lg text-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
          Welcome 👋
        </h1>

        <Image
          src="/home.jpg"
          alt="Home"
          width={400}
          height={250}
          className="rounded-xl shadow-lg mb-6"
        />

        <p className="text-gray-600 mb-8">
          This is our stylish homepage built with Next.js, TailwindCSS, and TypeScript.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/about"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 bg-pink-600 text-white rounded-lg shadow-md hover:bg-pink-700 transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Home;
