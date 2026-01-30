import Image from "next/image";
import { notFound } from "next/navigation";

const instrutores = [
  {
    slug: "carlos-silva",
    nome: "Carlos Silva",
    experiencia: "Instrutor há 8 anos",
    descricao:
      "Especialista em condutores iniciantes e pessoas ansiosas. Aulas personalizadas focadas em segurança e confiança.",
    whatsapp: "19999999999",
    local: "Campinas – SP",
  },
  {
    slug: "fernanda-rocha",
    nome: "Fernanda Rocha",
    experiencia: "Instrutora há 5 anos",
    descricao:
      "Foco em aulas práticas e preparação para prova do Detran, com didática simples e objetiva.",
    whatsapp: "19999999998",
    local: "Campinas – SP",
  },
  {
    slug: "marcos-oliveira",
    nome: "Marcos Oliveira",
    experiencia: "Instrutor há 10 anos",
    descricao: "Experiência com aulas personalizadas em Campinas.",
    whatsapp: "19999999997",
    local: "Campinas – SP",
  },
];

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function InstrutorPage({ params }: PageProps) {
  const { slug } = await params;

  const instrutor = instrutores.find(
    (i) => i.slug === slug
  );

  if (!instrutor) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      {/* Cabeçalho */}
      <div className="flex flex-col items-center text-center">
        <div className="relative w-36 h-36 mb-4">
          <Image
            src="/instructor-placeholder.jpg"
            alt={instrutor.nome}
            fill
            className="object-cover rounded-full border-4 border-white shadow"
          />
        </div>

        <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
          ✔ Instrutor verificado
        </span>

        <h1 className="text-2xl font-bold">{instrutor.nome}</h1>
        <p className="text-gray-600">{instrutor.experiencia}</p>
        <p className="text-gray-500 mt-1">📍 {instrutor.local}</p>
      </div>

      {/* Descrição */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-2">
          Sobre o instrutor
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {instrutor.descricao}
        </p>
      </section>

      {/* CTA */}
      <div className="mt-10">
        <a
          href={`https://wa.me/55${instrutor.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 transition"
        >
          Falar com {instrutor.nome} no WhatsApp
        </a>
      </div>
    </main>
  );
}
