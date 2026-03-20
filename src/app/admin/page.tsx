"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase";
import { Appointment } from "@/lib/types";

const statusLabels: Record<string, { label: string; color: string }> = {
  pending: { label: "Pendente", color: "bg-yellow-50 text-yellow-700" },
  confirmed: { label: "Confirmado", color: "bg-green-50 text-green-700" },
  cancelled: { label: "Cancelado", color: "bg-red-50 text-red-500" },
};

export default function AdminAgendamentos() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const load = useCallback(async () => {
    const supabase = createClient();
    let query = supabase.from("appointments").select("*").order("created_at", { ascending: false });
    if (filter !== "all") query = query.eq("status", filter);
    const { data } = await query;
    setAppointments((data as Appointment[]) || []);
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  async function updateStatus(id: string, status: string) {
    const supabase = createClient();
    await supabase.from("appointments").update({ status }).eq("id", id);
    load();
  }

  if (loading) {
    return <div className="text-gray-400 text-center py-12">Carregando...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-900">Agendamentos</h1>
        <div className="flex gap-2">
          {[
            { value: "all", label: "Todos" },
            { value: "pending", label: "Pendentes" },
            { value: "confirmed", label: "Confirmados" },
            { value: "cancelled", label: "Cancelados" },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === f.value
                  ? "bg-teal-50 text-teal-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
          Nenhum agendamento encontrado
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-4 py-3 font-medium text-gray-600">Paciente</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Especialidade</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Data/Hora</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Contato</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                <th className="text-right px-4 py-3 font-medium text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt) => {
                const status = statusLabels[apt.status] || statusLabels.pending;
                return (
                  <tr key={apt.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{apt.name}</p>
                      {apt.message && (
                        <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[200px]">
                          {apt.message}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{apt.specialty}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(apt.preferred_date).toLocaleDateString("pt-BR")} às {apt.preferred_time}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-gray-600">{apt.phone}</p>
                      <p className="text-xs text-gray-400">{apt.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {apt.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(apt.id, "confirmed")}
                            className="text-green-600 hover:text-green-800 text-xs font-medium mr-2"
                          >
                            Confirmar
                          </button>
                          <button
                            onClick={() => updateStatus(apt.id, "cancelled")}
                            className="text-red-500 hover:text-red-700 text-xs font-medium"
                          >
                            Cancelar
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
