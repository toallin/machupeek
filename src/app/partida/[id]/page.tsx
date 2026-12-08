import { VirusDefenseGame } from "@/components/VirusDefenseGame";
import { EX_CHARACTERS } from "@/data/exes";
import { notFound } from "next/navigation";

interface ChallengePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return EX_CHARACTERS.filter(
    (character) => character.selectable !== false
  ).map((character) => ({ id: character.id }));
}

export default async function ChallengePage({ params }: ChallengePageProps) {
  const { id } = await params;
  const character = EX_CHARACTERS.find(
    (candidate) => candidate.id === id && candidate.selectable !== false
  );

  if (!character) {
    notFound();
  }

  return <VirusDefenseGame character={character} />;
}
