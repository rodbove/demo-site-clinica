import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { Post } from "@/lib/types";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artigos sobre saúde, bem-estar e qualidade de vida.",
};

export default async function BlogPage() {
  const supabase = await createServerSupabaseClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog</h1>
      <p className="text-gray-500 mb-10">
        Dicas e informações para cuidar melhor da sua saúde
      </p>

      {!posts || posts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8 text-center text-gray-400">
          Nenhum artigo publicado ainda.
        </div>
      ) : (
        <div className="space-y-6">
          {(posts as Post[]).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                {post.cover_url && (
                  <img
                    src={post.cover_url}
                    alt=""
                    className="w-32 h-24 rounded-lg object-cover flex-shrink-0"
                  />
                )}
                <div>
                  <h2 className="font-bold text-gray-900 mb-1">{post.title}</h2>
                  <p className="text-gray-500 text-sm line-clamp-2">{post.excerpt}</p>
                  <p className="text-teal-600 text-xs font-medium mt-2">
                    {new Date(post.created_at).toLocaleDateString("pt-BR")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
