import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rick and Morty - Characters",
  description: "Explora todos los personajes de Rick and Morty",
};

interface CharactersLayoutProps {
  children: ReactNode;
}

export default function CharactersLayout({ children }: CharactersLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-blue-900 to-purple-900">
      <nav className="bg-black bg-opacity-40 backdrop-blur-sm sticky top-0 z-50 border-b-4 border-green-400">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link
            href="/characters"
            className="text-white text-3xl font-bold hover:text-green-400 transition"
          >
            🛸 Rick and Morty Universe
          </Link>
        </div>
      </nav>
      {children}
    </div>
  );
}