import { forwardKioskRequest } from "$lib/server/kiosk-api";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = ({ params }) => {
  const { status } = params;
  if (status !== "0" && status !== "1") {
    return json({ message: "Invalid close status" }, { status: 400 });
  }

  return forwardKioskRequest(`/close/${status}`);
};
