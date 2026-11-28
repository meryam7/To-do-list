const SUPABASE_URL = "https://VOTRE-PROJET.supabase.co";
const SUPABASE_KEY = "VOTRE_CLE_ANON";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let taches = [];
const $ = id => document.getElementById(id);
console.log("script chargé");