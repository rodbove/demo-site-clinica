import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-bold text-white mb-3">VidaPlena Clínica</h3>
            <p className="text-sm leading-relaxed">
              Cuidando da sua saúde com excelência e humanização.
              Profissionais qualificados e tecnologia de ponta.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Links</h4>
            <nav className="space-y-2 text-sm">
              <Link href="/sobre" className="block hover:text-white transition-colors">
                Sobre Nós
              </Link>
              <Link href="/especialidades" className="block hover:text-white transition-colors">
                Especialidades
              </Link>
              <Link href="/blog" className="block hover:text-white transition-colors">
                Blog
              </Link>
              <Link href="/contato" className="block hover:text-white transition-colors">
                Contato
              </Link>
            </nav>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Contato</h4>
            <div className="space-y-2 text-sm">
              <p>Rua das Flores, 123 - Centro</p>
              <p>São Paulo - SP, 01234-567</p>
              <p>(11) 99999-9999</p>
              <p>contato@vidaplena.com.br</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
          &copy; {new Date().getFullYear()} VidaPlena Clínica. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
