'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Character } from '@/types/rickandmorty';

export default function SearchCharacters() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    name: '',
    status: '',
    gender: '',
    species: '',
  });

  useEffect(() => {
    const searchCharacters = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.name) params.append('name', filters.name);
        if (filters.status) params.append('status', filters.status);
        if (filters.gender) params.append('gender', filters.gender);
        if (filters.species) params.append('species', filters.species);

        const res = await fetch(
          `https://rickandmortyapi.com/api/character?${params.toString()}`
        );
        
        if (res.ok) {
          const data = await res.json();
          setCharacters(data.results);
        } else {
          setCharacters([]);
        }
      } catch (error) {
        console.error('Error:', error);
        setCharacters([]);
      }
      setLoading(false);
    };

    const debounce = setTimeout(() => {
      searchCharacters();
    }, 500);

    return () => clearTimeout(debounce);
  }, [filters]);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-8">
          🔍 Búsqueda en Tiempo Real (CSR)
        </h1>

        <div className="bg-gray-900 bg-opacity-80 rounded-xl p-6 mb-8 border-2 border-green-400">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
              className="px-4 py-3 rounded-lg bg-gray-800 text-white border-2 border-gray-700 focus:border-green-400 outline-none"
            />

            <select
              aria-label="Estado"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="px-4 py-3 rounded-lg bg-gray-800 text-white border-2 border-gray-700 focus:border-green-400 outline-none"
            >
              <option value="">Todos los estados</option>
              <option value="alive">Alive</option>
              <option value="dead">Dead</option>
              <option value="unknown">Unknown</option>
            </select>

            <select
              aria-label="Género"
              value={filters.gender}
              onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
              className="px-4 py-3 rounded-lg bg-gray-800 text-white border-2 border-gray-700 focus:border-green-400 outline-none"
            >
              <option value="">Todos los géneros</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="genderless">Genderless</option>
              <option value="unknown">Unknown</option>
            </select>

            <input
              type="text"
              placeholder="Especie..."
              value={filters.species}
              onChange={(e) => setFilters({ ...filters, species: e.target.value })}
              className="px-4 py-3 rounded-lg bg-gray-800 text-white border-2 border-gray-700 focus:border-green-400 outline-none"
            />
          </div>
        </div>

        {loading && (
          <p className="text-white text-center text-2xl">Buscando... 🛸</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map((character) => (
            <Link
              key={character.id}
              href={`/characters/${character.id}`}
              className="transform transition hover:scale-105"
            >
              <div className="bg-gray-900 bg-opacity-80 text-white rounded-xl shadow-lg p-4 hover:shadow-2xl border-2 border-green-400">
                <Image
                  width={150}
                  height={150}
                  src={character.image}
                  alt={character.name}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                  loading="lazy"
                />
                <h2 className="text-lg font-bold">{character.name}</h2>
                <p className="text-sm text-gray-400">{character.species}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2 ${
                  character.status === 'Alive' ? 'bg-green-500' :
                  character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'
                }`}>
                  {character.status}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {!loading && characters.length === 0 && (
          <p className="text-white text-center text-2xl mt-8">
            No se encontraron personajes 😢
          </p>
        )}
      </div>
    </div>
  );
}