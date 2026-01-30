"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface InstrutorCardProps {
  slug: string;
  nome: string;
  experiencia: string;
  descricao: string;
  whatsapp?: string;
}

export default function InstrutorCard({
  slug,
  nome,
  experiencia,
  descricao,
  whatsapp = "19999999999",
}: InstrutorCardProps) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/instructors/${slug}`)}
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-6
                 flex flex-col items-center text-center cursor-pointer"
    >
      {/* Foto */}
      <div className="relative w-28 h-28 mb-4">
        <Image
          src="/instructor-placeholder.jpg"
          alt={`Instrutor ${nome}`}
          fill
          className="object-cover rounded-full border-4 border-white shadow"
        />
      </div>

      <h3 className="text-lg font-semibold text-gray-900">{nome}</h3>
      <p className="text-sm text-gray-600">{experiencia}</p>
      <p className="text-sm text-gray-700 mt-2">{descricao}</p>

      <a
        href={`https://wa.me/55${whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="mt-4 w-full bg-green-500 text-white py-3 rounded-xl
                   font-semibold hover:bg-green-600 transition"
      >
        Falar no WhatsApp
      </a>
    </div>
  );
}
