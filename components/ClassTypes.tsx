export default function ClassTypes() {
  return (
    <section className="w-full bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Tipos de aula
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-lg">
          <div className="bg-white p-6 rounded-lg shadow-sm">🚗 Iniciantes</div>
          <div className="bg-white p-6 rounded-lg shadow-sm">🛡️ Direção defensiva</div>
          <div className="bg-white p-6 rounded-lg shadow-sm">🤖 Direção autônoma</div>
          <div className="bg-white p-6 rounded-lg shadow-sm">🔁 Reforço prático</div>
        </div>
      </div>
    </section>
  );
}
