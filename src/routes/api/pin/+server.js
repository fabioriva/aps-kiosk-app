import { forwardKioskRequest } from "$lib/server/kiosk-api";

export function GET({ request }) {
  const pin = new URL(request.url).searchParams.get("pin");

  return forwardKioskRequest("/pin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pin }),
  });
}