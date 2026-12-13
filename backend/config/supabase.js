
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

// Get credentials from the .env file
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// Check whether credentials exist
if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase credentials are missing. Check your .env file.");
}

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

// Export the client
module.exports = supabase;
