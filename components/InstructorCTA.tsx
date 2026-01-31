export default function InstructorCTA() {
  return (
    <section className="w-full bg-blue-500 text-white">
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">
          Você é instrutor de direção?
        </h2>

        <p className="mt-4 text-lg">
          Divulgue seu trabalho e encontre novos alunos em Campinas.
        </p>

        <ul className="mt-6 space-y-2">
          <li>✔ Crie seu perfil gratuitamente</li>
          <li>✔ Apareça para quem realmente está procurando</li>
          <li>✔ Faça renda extra com mais visibilidade</li>
        </ul>

        <div className="mt-8">
          <a
            href="https://wa.me/5519982500424"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
            target="_blank"
          >
            Seja um dos primeiros a se cadastrar
          </a>
        </div>
      </div>
    </section>
  );
}
