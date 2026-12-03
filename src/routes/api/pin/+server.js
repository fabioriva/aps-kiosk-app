import { PUBLIC_API } from "$env/static/public";
import { json } from "@sveltejs/kit";

export async function GET({ request }) {
  const pin = new URL(request.url).searchParams.get("pin");
  if (!pin?.trim()) {
    return json({ error: "PIN is required" }, { status: 400 });
  }

  const url = PUBLIC_API + "/pin";
  const res = await fetch(url, {
    method: "POST",
    body: JSON.stringify({ pin }),
  });
  const data = await res.json();
  return json(data);
}