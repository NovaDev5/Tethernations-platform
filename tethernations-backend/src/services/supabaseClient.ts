import dotenv from "dotenv";
dotenv.config();
import { createClient } from "@supabase/supabase-js";
const supabase_project_url = process.env.SUPABASE_URL;
const supabase_project_anon_key = process.env.SUPABASE_ANON_KEY;

export const supabase_Client = createClient(
  supabase_project_url as string,
  supabase_project_anon_key as string,
);
