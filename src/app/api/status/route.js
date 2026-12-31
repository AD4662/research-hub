import { createClient } from "@/lib/supabase/server";

export async function GET() {
  return Response.json({
    project: "ResearchHub",
    status: "Running",
    message: "Our backend API is working!",
  });
}

export async function POST(request) {
  try {
    // 1. Check the request content type
    const contentType = request.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      return Response.json(
        {
          success: false,
          message: "Content-Type must be application/json.",
        },
        { status: 415 },
      );
    }

    // 2. Create Supabase server client
    const supabase = await createClient();

    // 3. Verify authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return Response.json(
        {
          success: false,
          message: "Authentication required.",
        },
        { status: 401 },
      );
    }

    // 4. Read incoming JSON
    let body;

    try {
      body = await request.json();
    } catch {
      return Response.json(
        {
          success: false,
          message: "Invalid JSON body.",
        },
        { status: 400 },
      );
    }

    // 5. Validate request body
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json(
        {
          success: false,
          message: "Invalid request data.",
        },
        { status: 400 },
      );
    }

    const { title, description, category } = body;

    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      typeof category !== "string"
    ) {
      return Response.json(
        {
          success: false,
          message: "Invalid field types.",
        },
        { status: 400 },
      );
    }

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    const cleanCategory = category.trim();

    if (!cleanTitle || !cleanDescription || !cleanCategory) {
      return Response.json(
        {
          success: false,
          message: "All fields are required.",
        },
        { status: 400 },
      );
    }

    if (
      cleanTitle.length > 200 ||
      cleanDescription.length > 5000 ||
      cleanCategory.length > 100
    ) {
      return Response.json(
        {
          success: false,
          message: "One or more fields exceed the allowed length.",
        },
        { status: 400 },
      );
    }

    // 6. Insert into Supabase
    const { data, error } = await supabase
      .from("research")
      .insert({
        title: cleanTitle,
        description: cleanDescription,
        category: cleanCategory,
        user_id: user.id,
      })
      .select()
      .single();

    // 7. Handle database errors
    if (error) {
      console.error("Supabase error:", error);

      return Response.json(
        {
          success: false,
          message: "Unable to save research.",
        },
        { status: 500 },
      );
    }

    // 8. Return successful response
    return Response.json(
      {
        success: true,
        message: "Research saved successfully!",
        research: data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unexpected API error:", error);

    return Response.json(
      {
        success: false,
        message: "Internal server error.",
      },
      { status: 500 },
    );
  }
}
