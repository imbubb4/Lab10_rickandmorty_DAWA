import Link from 'next/link';
import { Metadata } from 'next';
import { Character, CharacterListResponse } from '@/types/rickandmorty';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export const dynamicParams = true;

interface CharacterPageProps {
  params: {
    id: string;
  };
}

async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 } // Revalida cada 10 días (ISR)
  });
  
  if (!res.ok) {
    notFound();
  }
  return res.json();
}

export async function generateStaticParams() {
  // Genera rutas estáticas para los primeros 826 personajes
  const res = await fetch('https://rickandmortyapi.com/api/character');
  const data: CharacterListResponse = await res.json();
  const totalPages = data.info.pages;
  
  let allCharacters: Character[] = [];
  
  // Obtener todos los personajes de todas las páginas
  for (let page = 1; page <= totalPages; page++) {
    const pageRes = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
    const pageData: CharacterListResponse = await pageRes.json();
    allCharacters = [...allCharacters, ...pageData.results];
  }
  
  return allCharacters.map((character) => ({
    id: character.id.toString(),
  }));
}

export async function generateMetadata({ params }: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);
  
  return {
    title: `${character.name} - Rick and Morty`,
    description: `Información sobre ${character.name}`,
  };
}

const statusColors: Record<string, string> = {
  Alive: 'bg-green-500',
  Dead: 'bg-red-500',
  unknown: 'bg-gray-500',
};

const genderIcons: Record<string, string> = {
  Male: '♂️',
  Female: '♀️',
  Genderless: '⚪',
  unknown: '❓',
};

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto bg-gray-900 bg-opacity-90 rounded-2xl shadow-2xl overflow-hidden border-4 border-green-400">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 p-8">
          <h1 className="text-5xl font-bold text-white text-center drop-shadow-lg">
            {character.name}
          </h1>
          <p className="text-white text-center text-xl mt-2">
            ID: #{character.id}
          </p>
        </div>

        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Imagen */}
            <div className="flex-1 flex justify-center items-start">
              <div className="relative">
                <Image
                  width={300}
                  height={300}
                  src={character.image}
                  alt={character.name}
                  className="rounded-xl shadow-2xl border-4 border-green-400"
                  priority
                />
                <span className={`absolute top-4 right-4 ${statusColors[character.status]} text-white px-4 py-2 rounded-full font-bold shadow-lg`}>
                  {character.status}
                </span>
              </div>
            </div>

            {/* Información */}
            <div className="flex-1 text-white space-y-6">
              <div className="bg-gray-800 rounded-xl p-6 border-2 border-green-400">
                <h3 className="text-2xl font-bold mb-4 text-green-400">📋 Información Básica</h3>
                <div className="space-y-3">
                  <p className="text-lg">
                    <strong className="text-green-400">Especie:</strong> {character.species}
                  </p>
                  {character.type && (
                    <p className="text-lg">
                      <strong className="text-green-400">Tipo:</strong> {character.type}
                    </p>
                  )}
                  <p className="text-lg">
                    <strong className="text-green-400">Género:</strong> {genderIcons[character.gender]} {character.gender}
                  </p>
                  <p className="text-lg">
                    <strong className="text-green-400">Estado:</strong> {character.status}
                  </p>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl p-6 border-2 border-blue-400">
                <h3 className="text-2xl font-bold mb-4 text-blue-400">🌍 Ubicación</h3>
                <div className="space-y-3">
                  <p className="text-lg">
                    <strong className="text-blue-400">Origen:</strong> {character.origin.name}
                  </p>
                  <p className="text-lg">
                    <strong className="text-blue-400">Última ubicación:</strong> {character.location.name}
                  </p>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl p-6 border-2 border-purple-400">
                <h3 className="text-2xl font-bold mb-4 text-purple-400">📺 Episodios</h3>
                <p className="text-lg">
                  <strong className="text-purple-400">Apariciones:</strong> {character.episode.length} episodios
                </p>
                <div className="mt-3 max-h-40 overflow-y-auto">
                  <div className="grid grid-cols-5 gap-2">
                    {character.episode.map((ep, index) => {
                      const episodeNum = ep.split('/').pop();
                      return (
                        <span key={index} className="bg-purple-600 text-white px-2 py-1 rounded text-sm text-center">
                          {episodeNum}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl p-6 border-2 border-gray-400">
                <p className="text-sm text-gray-400">
                  <strong>Creado:</strong> {new Date(character.created).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-800 flex gap-4 justify-center">
          <Link
            href="/characters"
            className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105 shadow-lg"
          >
            ← Volver a la lista
          </Link>
          <Link
            href="/characters/search"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105 shadow-lg"
          >
            🔍 Buscar
          </Link>
        </div>
      </div>
    </div>
  );
}