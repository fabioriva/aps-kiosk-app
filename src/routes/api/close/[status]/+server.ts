import { PUBLIC_API } from "$env/static/public";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async ({ params }) => {
  const { status } = params;
  if (status !== "0" && status !== "1") {
    return json({ error: "Invalid close status" }, { status: 400 });
  }

  const res = await fetch(`${PUBLIC_API}/close/${status}`);
  const data = await res.json();
  return json(data);
};
