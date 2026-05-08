import { hasSupabaseConfig, supabase, supabaseConfigError } from 'boot/supabase'

export async function signInWithPassword (email, password) {
  if (!hasSupabaseConfig || !supabase) {
    throw new Error(supabaseConfigError)
  }

  // Keep service focused on API interaction and return normalized result.
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) {
    throw new Error(error.message)
  }

  return data
}
