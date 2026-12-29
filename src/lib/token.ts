import { createHash } from "crypto";

export const PASSWORD = process.env.STAFF_PASSWORD ?? "papertrail123";
export const TOKEN = createHash("sha256").update(`papertrail:${PASSWORD}`).digest("hex");
