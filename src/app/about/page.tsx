import Link from "next/link";
import React from "react";

const About: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-blue-300 text-white py-4 shadow-md text-center">
        <h1 className="text-3xl font-bold">About Us</h1>
      </header>

      {/* Content */}
      <section className="flex flex-col items-center justify-center flex-1 p-6">
        <p className="text-gray-700 text-center max-w-md mb-8">
          We design and develop modern, responsive, and user-friendly websites for all kinds of projects.
        </p>

        <div className="flex gap-4">
          <Link
            href="/"
            className="px-5 py-2 bg-orange-100 text-white rounded-lg hover:bg-orange-600 transition"
          >
            Home
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2 bg-orange-300 text-white rounded-lg hover:bg-orange-300 transition"
          >
            Contact
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
