import { archive, person, proof, systems, timeline } from "@/lib/content";

export function GET() {
  return Response.json({
    person,
    systems,
    timeline,
    proof,
    archive,
  });
}
