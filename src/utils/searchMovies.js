import { supabase } from "../lib/config";

export async function searchMovies(embedding) {
  const { data, error } = await supabase.rpc("match_movies", {
    query_embedding: embedding,
    match_count: 1,
  });

  console.log("RPC Error:", error);
  console.log("RPC Data:", data);

  if (error) {
    throw error;
  }

  if (!data || data.length === 0) {
    return null;
  }

  return data[0];
}
