import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      {/* Profile Picture */}
      <div className="mb-6">
        <Image
          src="/hero.jpg"   // 👈 public folder me apni image ka naam
          alt="My Profile"
          width={200}
          height={100}
          className="rounded-full shadow-lg"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-purple-600 mb-4">
        Welcome to My Website
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-700 max-w-xl">
        This is a simple Next.js 15 website built with TypeScript and TailwindCSS.
        No extra packages, just clean and minimal setup.
      </p>
    </main>
  );
}
