import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
  <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black font-sans flex items-center">
      <main className="mx-auto w-full max-w-5xl p-8 sm:p-16">
        <div className="rounded-3xl bg-black/60 border border-white/5 shadow-2xl backdrop-blur-md p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Rick and Morty Explorer
            </h1>
            <p className="mt-4 text-lg text-gray-300 max-w-xl">
              Navega la lista completa de personajes, consulta sus episodios y detalles.
              Páginas rápidas, optimizadas y listas para desplegar.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                href="/characters"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-green-400 hover:bg-green-500 text-black font-semibold px-6 py-3 shadow-lg transition"
                aria-label="Ir a la lista de personajes"
              >
                Ver Personajes
                <span className="text-xl">→</span>
              </Link>

              <Link
                href="/characters/search"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-700 text-gray-200 px-5 py-3 hover:bg-white/5 transition"
                aria-label="Buscar personajes"
              >
                Buscar
              </Link>
            </div>
          </div>

          {/* Imagen eliminada por petición del usuario; se mantiene el espacio para que el texto tenga mejor proporción en pantallas grandes */}
        </div>
        <p className="mt-6 text-center text-sm text-gray-400">Despliegue listo — la vista principal redirige a la lista de personajes.</p>
      </main>
    </div>
  );
}
