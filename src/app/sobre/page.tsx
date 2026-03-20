import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description: "Conheça a história e os valores da VidaPlena Clínica.",
};

export default function SobrePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Sobre Nós</h1>

      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          A VidaPlena Clínica nasceu em 2010 com o propósito de oferecer atendimento
          médico humanizado e acessível. Ao longo dos anos, nos consolidamos como
          referência em saúde na região, investindo constantemente em tecnologia e
          na formação de nossa equipe.
        </p>

        <div className="grid gap-8 md:grid-cols-2 mt-10">
          <div className="bg-teal-50 rounded-xl p-6">
            <h2 className="font-bold text-teal-900 text-lg mb-2">Missão</h2>
            <p className="text-teal-800 text-sm leading-relaxed">
              Promover saúde e qualidade de vida através de um atendimento ético,
              humanizado e baseado em evidências científicas.
            </p>
          </div>
          <div className="bg-teal-50 rounded-xl p-6">
            <h2 className="font-bold text-teal-900 text-lg mb-2">Visão</h2>
            <p className="text-teal-800 text-sm leading-relaxed">
              Ser reconhecida como clínica referência em excelência no atendimento
              e inovação em saúde na região.
            </p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mt-10">Nossos Valores</h2>
        <ul className="space-y-3">
          {[
            "Ética e transparência em todas as relações",
            "Respeito e empatia com cada paciente",
            "Compromisso com a excelência clínica",
            "Inovação contínua em processos e tecnologia",
            "Responsabilidade social e ambiental",
          ].map((value) => (
            <li key={value} className="flex items-start gap-3 text-gray-600">
              <span className="text-teal-600 mt-1 flex-shrink-0">&#10003;</span>
              {value}
            </li>
          ))}
        </ul>

        <div className="bg-gray-50 rounded-xl p-6 mt-10">
          <h2 className="font-bold text-gray-900 text-lg mb-3">Estrutura</h2>
          <div className="grid gap-4 sm:grid-cols-3 text-center">
            {[
              { number: "8+", label: "Consultórios" },
              { number: "15+", label: "Especialistas" },
              { number: "10k+", label: "Pacientes atendidos" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-teal-600">{stat.number}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
