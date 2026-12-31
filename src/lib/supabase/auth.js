//Signup → Verification email → Callback route → Session creation → Dashboard.
import { createClient } from "@/lib/supabase/client";

export async function signUpWithEmail(fullName, email, password) {
  const supabase = createClient();

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,

      options: {
        data: {
          full_name: fullName,
        },

        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      throw error;
    }

    return {
      success: true,
      data,
      message: "Account created successfully. Please verify your email.",
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function loginWithEmail(email, password) {
  const supabase = createClient();

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      throw error;
    }
    return {
      success: true,
      data,
      message: "Logged in successfully.",
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function logoutUser() {
  const supabase = createClient();

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }

    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}
