import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white px-6">

      <div className="flex flex-col items-center text-center space-y-2">
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/pic1.jpg"
            alt="URL shortener illustration"
            fill
            className="object-contain hover:scale-105 transition-transform duration-500"
            priority
          />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-blue-400 tracking-wide">
          URL Shortener
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-md">
          The simplest and most powerful way to shorten, track, and manage your links.
        </p>

        <Link href="/shorten" ><button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-blue-500/50">
          Get Started
        </button></Link>
      </div>
    </main>
  );
}
