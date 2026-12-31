"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createResearch(formData) {
  const supabase = await createClient();

  // Verify the logged-in user
  const { data, error: authError } = await supabase.auth.getClaims();

  if (authError || !data?.claims?.sub) {
    return {
      success: false,
      error: "You must be logged in.",
    };
  }

  const userId = data.claims.sub;

  const title = formData.get("title");
  const description = formData.get("description");
  const category = formData.get("category");

  const { data: research, error } = await supabase
    .from("research")
    .insert({
      title,
      description,
      category,
      user_id: userId,
    })
    .select()
    .single();

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  revalidatePath("/dashboard");

  return {
    success: true,
    data: research,
  };
}

export async function updateResearch(formData) {
  const supabase = await createClient();

  const { data, error: authError } = await supabase.auth.getClaims();

  if (authError || !data?.claims?.sub) {
    return {
      success: false,
      error: "You must be logged in.",
    };
  }

  const userId = data.claims.sub;

  const id = formData.get("id");
  const title = formData.get("title");
  const description = formData.get("description");
  const category = formData.get("category");

  const { data: updatedResearch, error } = await supabase
    .from("research")
    .update({
      title,
      description,
      category,
    })
    .eq("id", id)
    .eq("user_id", userId)
    .select()
    .maybeSingle();

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  if (!updatedResearch) {
    return {
      success: false,
      error: "Article not found or you don't have permission.",
    };
  }

  revalidatePath("/dashboard");

  return {
    success: true,
    data: updatedResearch,
  };
}

export async function deleteResearch(formData) {
  const supabase = await createClient();

  // Verify the logged-in user
  const { data, error: authError } = await supabase.auth.getClaims();

  if (authError || !data?.claims?.sub) {
    return {
      success: false,
      error: "You must be logged in.",
    };
  }

  const userId = data.claims.sub;
  const id = formData.get("id");

  if (!id) {
    return {
      success: false,
      error: "Article ID is missing.",
    };
  }

  const { data: deletedResearch, error } = await supabase
    .from("research")
    .delete()
    .eq("id", id)
    .eq("user_id", userId)
    .select("id")
    .maybeSingle();

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  if (!deletedResearch) {
    return {
      success: false,
      error: "Article not found or you don't have permission.",
    };
  }

  revalidatePath("/dashboard");

  return {
    success: true,
    message: "Article deleted successfully.",
  };
}
