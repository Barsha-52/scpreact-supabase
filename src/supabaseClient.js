// Centralized Supabase client
import { createClient } from '@supabase/supabase-js';

// Vite exposes env vars via import.meta.env
const supabaseUrl = "https://vjupisjdieidrfseaorr.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqdXBpc2pkaWVpZHJmc2Vhb3JyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5OTkzNTAsImV4cCI6MjA3NzU3NTM1MH0.F6-xTPRKVcUe27Mx1uUVR_z3H3LmU1im7aR4MeLvH8Y";

// Create a single client for your app
export const supabase = createClient(supabaseUrl, supabaseKey);

// Helpers used by Admin auth (optional emailless “magic link” or OAuth could be added later)
// For this tutorial we’ll use anon reads + “temporary” login via supabase.auth.signInWithPassword.
// Create a test user in Supabase Auth for admin access.