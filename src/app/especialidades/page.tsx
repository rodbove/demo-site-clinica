import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Especialidades",
  description: "Conheça as especialidades médicas disponíveis na VidaPlena Clínica.",
};

const specialtiesData = [
  {
    name: "Clínica Geral",
    desc: "Atendimento abrangente para diagnóstico, tratamento e acompanhamento de condições de saúde. Primeiro ponto de contato para avaliação clínica completa.",
  },
  {
    name: "Cardiologia",
    desc: "Prevenção, diagnóstico e tratamento de doenças cardiovasculares. Exames como eletrocardiograma, ecocardiograma e teste ergométrico.",
  },
  {
    name: "Dermatologia",
    desc: "Cuidados com a pele, cabelos e unhas. Tratamento de acne, dermatites, manchas e procedimentos estéticos dermatológicos.",
  },
  {
    name: "Ortopedia",
    desc: "Tratamento de lesões e doenças do sistema musculoesquelético. Fraturas, entorses, artrose e reabilitação.",
  },
  {
    name: "Pediatria",
    desc: "Acompanhamento do desenvolvimento infantil, vacinação e tratamento de doenças comuns na infância.",
  },
  {
    name: "Ginecologia",
    desc: "Saúde da mulher em todas as fases da vida. Exames preventivos, pré-natal e tratamentos ginecológicos.",
  },
  {
    name: "Nutrição",
    desc: "Orientação alimentar personalizada para emagrecimento, ganho de massa, dietas especiais e reeducação alimentar.",
  },
  {
    name: "Psicologia",
    desc: "Apoio psicológico individual e familiar. Terapia cognitivo-comportamental, ansiedade, depressão e desenvolvimento pessoal.",
  },
];

export default function EspecialidadesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Especialidades</h1>
      <p className="text-gray-500 mb-10">
        Equipe multidisciplinar pronta para cuidar da sua saúde
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {specialtiesData.map((spec) => (
          <div
            key={spec.name}
            className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <div>
                <h2 className="font-bold text-gray-900 mb-1">{spec.name}</h2>
                <p className="text-gray-500 text-sm leading-relaxed">{spec.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/contato"
          className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          Agendar Consulta
        </Link>
      </div>
    </div>
  );
}
