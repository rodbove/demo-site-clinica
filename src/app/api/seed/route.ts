import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { posts } from "@/seed/data";

export async function POST() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { count } = await supabase.from("posts").select("*", { count: "exact", head: true });
  if (count && count > 0) {
    return NextResponse.json({ message: "Already seeded" });
  }

  const { error } = await supabase.from("posts").insert(posts);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Seeded successfully", posts: posts.length });
}
