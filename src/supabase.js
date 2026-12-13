import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const ADMIN_UID = import.meta.env.VITE_ADMIN_UID

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)

console.log('Supabase ulanish sozlamalari tayyor!')