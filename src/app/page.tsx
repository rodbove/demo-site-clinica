import Link from "next/link";
import { specialties } from "@/lib/types";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "VidaPlena Clínica",
  description: "Clínica médica multidisciplinar com profissionais qualificados.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua das Flores, 123",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "01234-567",
    addressCountry: "BR",
  },
  telephone: "(11) 99999-9999",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "12:00",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Sua saúde em boas mãos
            </h1>
            <p className="mt-4 text-lg text-teal-100 leading-relaxed">
              Cuidado médico humanizado com profissionais experientes.
              Agende sua consulta online e seja atendido com conforto e segurança.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contato"
                className="bg-white text-teal-700 hover:bg-teal-50 px-6 py-3 rounded-lg font-semibold text-center transition-colors"
              >
                Agendar Consulta
              </Link>
              <Link
                href="/especialidades"
                className="border border-white/30 hover:bg-white/10 px-6 py-3 rounded-lg font-medium text-center transition-colors"
              >
                Nossas Especialidades
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            Especialidades
          </h2>
          <p className="text-gray-500 text-center mt-2 mb-10">
            Equipe multidisciplinar para cuidar de você
          </p>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {specialties.map((spec) => (
              <div
                key={spec}
                className="bg-white rounded-xl p-5 border border-gray-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">{spec}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            Por que escolher a VidaPlena?
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Equipe Qualificada",
                desc: "Profissionais com anos de experiência e formação nas melhores instituições do país.",
              },
              {
                title: "Tecnologia de Ponta",
                desc: "Equipamentos modernos para diagnósticos precisos e tratamentos eficazes.",
              },
              {
                title: "Atendimento Humanizado",
                desc: "Cuidamos de cada paciente de forma individualizada, com atenção e respeito.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-700 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold">Agende sua consulta agora</h2>
          <p className="mt-2 text-teal-200">
            Atendemos de segunda a sexta, das 8h às 18h
          </p>
          <Link
            href="/contato"
            className="inline-block mt-6 bg-white text-teal-700 hover:bg-teal-50 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Agendar Online
          </Link>
        </div>
      </section>
    </>
  );
}
