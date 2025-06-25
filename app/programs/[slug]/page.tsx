import { programDetailsContent } from "../../../components/content/otherProgramContent";
import ProgramDetailClient from "./programDetailClient";

export function generateMetadata({ params }: { params: { slug: string } }) {
  const program =
    programDetailsContent.programs[
      params?.slug as keyof typeof programDetailsContent.programs
    ];

  if (!program) {
    return {
      title: "Program Not Found",
    };
  }

  return {
    title: program.title,
    description: program.description,
  };
}

export default function ProgramPage({ params }: { params: { slug: string } }) {
  return <ProgramDetailClient slug={params.slug} />;
}
