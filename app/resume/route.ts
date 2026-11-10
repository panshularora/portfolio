import { readFile } from "fs/promises";
import { join } from "path";

export async function GET() {
  const file = await readFile(join(process.cwd(), "public", "panshul_arora_resume.pdf"));
  return new Response(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="panshul_arora_resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
