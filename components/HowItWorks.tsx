export default function HowItWorks() {
  return (
    <section className="w-full bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Como funciona
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <span className="text-3xl">🔍</span>
            <h3 className="mt-4 text-xl font-semibold">Encontre um instrutor</h3>
            <p className="mt-2 text-gray-600">
              Veja profissionais disponíveis em Campinas e escolha pelo perfil e experiência.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm">
            <span className="text-3xl">💬</span>
            <h3 className="mt-4 text-xl font-semibold">Contato direto</h3>
            <p className="mt-2 text-gray-600">
              Fale diretamente com o instrutor pelo WhatsApp, sem intermediários.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm">
            <span className="text-3xl">🚗</span>
            <h3 className="mt-4 text-xl font-semibold">Combine sua aula</h3>
            <p className="mt-2 text-gray-600">
              Horário, valor e local são combinados diretamente com o profissional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
