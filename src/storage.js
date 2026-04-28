import { supabase } from "./supabase.js";

export async function readSetups() {
  const { data, error } = await supabase.from("setups").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function addSetup(setup) {
  const { data, error } = await supabase.from("setups").insert([setup]).select().single();
  if (error) throw error;
  return data;
}

export async function deleteSetup(id) {
  const { error } = await supabase.from("setups").delete().eq("id", id);
  if (error) throw error;
  return true;
}

export async function findSetup(query) {
  const q = String(query || "").trim();
  if (!q) return null;

  const all = await readSetups();
  const lower = q.toLowerCase();

  return all.find(s =>
    String(s.id).toLowerCase() === lower ||
    String(s.title || "").toLowerCase().includes(lower)
  ) || null;
}

export async function searchSetups(query) {
  const q = String(query || "").trim().toLowerCase();
  const all = await readSetups();

  return all.filter(s =>
    `${s.title || ""} ${s.track || ""} ${s.car || ""} ${s.driver || ""}`.toLowerCase().includes(q)
  ).slice(0, 10);
}
