const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

// .env file bata credentials line
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// validate credentials
if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase credentials are missing. Check your .env file.");
}

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

// Export the client
module.exports = supabase;
