import Link from "next/link";
import React from "react";

const Contact: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-purple-600 text-white py-4 shadow-md text-center">
        <h1 className="text-3xl font-bold">📞 Contact Us</h1>
      </header>

      {/* Content */}
      <section className="flex flex-col items-center justify-center flex-1 p-6">
        <p className="text-gray-700 text-center max-w-md mb-8">
          You can reach us at{" "}
          <span className="font-semibold underline">contact@example.com</span>
        </p>

        <div className="flex gap-4">
          <Link
            href="/"
            className="px-5 py-2 bg-purple-100 text-white rounded-lg hover:bg-purple-400 transition"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="px-5 py-2 bg-purple-400 text-white rounded-lg hover:bg-purple-400 transition"
          >
            About
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Contact;
