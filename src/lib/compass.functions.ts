import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { compassSchema, emptyCompass, type Compass } from "./compass";

export const getMyCompass = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [{ data }, { data: projects }] = await Promise.all([
      context.supabase.from("student_compass").select("*").eq("user_id", context.userId).maybeSingle(),
      context.supabase.from("projects").select("slug, name").eq("owner_id", context.userId),
    ]);
    const base = emptyCompass();
    const compass: Compass = data
      ? {
          ...base,
          ...Object.fromEntries(Object.keys(base).map((k) => [k, (data as Record<string, unknown>)[k]])),
          needs: Array.isArray(data.needs) ? (data.needs as Compass["needs"]) : [],
        } as Compass
      : base;
    return { compass, projects: (projects ?? []) as { slug: string; name: string }[] };
  });

export const saveMyCompass = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => compassSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("student_compass")
      .upsert({ user_id: context.userId, ...data }, { onConflict: "user_id" });
    if (error) {
      console.error(error);
      throw new Error("Enregistrement impossible.");
    }
    return { ok: true };
  });
