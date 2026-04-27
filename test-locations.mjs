import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const { data, error } = await supabase.from("locations").select("*").limit(1);
  if (error) console.error(error);
  else console.log("Locations Columns:", data && data.length ? Object.keys(data[0]) : "No data, but we can check error. Error: " + error);
}
main();
