export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 border-t">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          
          <div>
            <p className="font-semibold text-gray-800">Boa Direção</p>
            <p>Campinas – SP</p>
          </div>

          <div>
            <p className="font-semibold text-gray-800">Importante</p>
            <p className="mt-1 max-w-md">
              A Boa Direção é uma plataforma de divulgação. Não realizamos aulas,
              não intermediamos pagamentos e não nos responsabilizamos pelos serviços prestados.
            </p>
          </div>

          <div>
            <p className="font-semibold text-gray-800">Links</p>
            <ul className="mt-1 space-y-1">
              <li>
                <a href="/termos" className="hover:underline">
                  Termos de uso
                </a>
              </li>
              <li>
                <a href="/contato" className="hover:underline">
                  Contato
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Boa Direção. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
