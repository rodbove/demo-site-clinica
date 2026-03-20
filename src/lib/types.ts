export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_url: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export const specialties = [
  "Clínica Geral",
  "Cardiologia",
  "Dermatologia",
  "Ortopedia",
  "Pediatria",
  "Ginecologia",
  "Nutrição",
  "Psicologia",
];
