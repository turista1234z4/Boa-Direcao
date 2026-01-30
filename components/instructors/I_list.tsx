import InstrutorCard from "./I_card";

const instrutores = [
  {
    slug: "carlos-silva",
    nome: "Carlos Silva",
    experiencia: "Instrutor há 8 anos",
    descricao: "Especialista em condutores iniciantes e pessoas ansiosas.",
  },
  {
    slug: "fernanda-rocha",
    nome: "Fernanda Rocha",
    experiencia: "Instrutora há 5 anos",
    descricao: "Foco em aulas práticas e preparação para prova do Detran.",
  },
  {
    slug: "marcos-oliveira",
    nome: "Marcos Oliveira",
    experiencia: "Instrutor há 10 anos",
    descricao: "Experiência com aulas personalizadas em Campinas.",
  },
];

export default function InstrutoresList() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {instrutores.map((instrutor) => (
            <InstrutorCard key={instrutor.slug} {...instrutor} />
          ))}
        </div>
      </div>
    </section>
  );
}
