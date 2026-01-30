export default function Hero() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Encontre instrutores de direção em Campinas e região
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Aulas práticas com profissionais qualificados, do seu jeito e no seu ritmo.
        </p>

        <div className="mt-10">
          <a
            href="/instructors"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Ver instrutores disponíveis
          </a>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          📍 Campinas e região
        </p>
      </div>
    </section>
  );
}
