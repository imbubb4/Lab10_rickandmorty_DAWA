import Link from "next/link";
import { CharacterListResponse, SimpleCharacter } from "@/types/rickandmorty";
import Image from "next/image";

async function getCharacters(): Promise<SimpleCharacter[]> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache", // SSG - Forzar caché
  });

  if (!res.ok) throw new Error("Error al cargar personajes");
  const data: CharacterListResponse = await res.json();

  return data.results.map((character) => ({
    id: character.id,
    name: character.name,
  }));
}

export default async function CharactersList() {
  const characters = await getCharacters();

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
          🌌 Personajes (SSG)
        </h1>
        
        <div className="mb-8 text-center">
          <Link
            href="/characters/search"
            className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105 shadow-lg"
          >
            🔍 Buscar Personajes
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map((character) => (
            <Link
              key={character.id}
              href={`/characters/${character.id}`}
              className="transform transition hover:scale-105"
            >
              <div className="bg-gray-900 bg-opacity-80 text-white rounded-xl shadow-lg p-6 hover:shadow-2xl cursor-pointer border-2 border-green-400 hover:border-green-300">
                <Image
                  width={150}
                  height={150}
                  src={`https://rickandmortyapi.com/api/character/avatar/${character.id}.jpeg`}
                  alt={character.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                  loading="lazy" // Lazy Loading
                  priority={false}
                />
                <h2 className="text-xl font-bold text-center capitalize">
                  {character.name}
                </h2>
                <p className="text-green-400 text-center mt-2">
                  ID: #{character.id}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}