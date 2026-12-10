import { existsSync } from "node:fs"
import { join } from "node:path"
import { notFound } from "next/navigation"

import { getTeamBySlug, getTeamPhoto, orderedTeams } from "../teams-data"
import { TeamDetailClient } from "./team-detail-client"

export function generateStaticParams() {
  return orderedTeams.map((team) => ({ team: team.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ team: string }> }) {
  const { team: slug } = await params
  const team = getTeamBySlug(slug)
  return team ? { title: `${team.name} - ${team.category}`, description: team.desc } : {}
}

export default async function TeamPage({ params }: { params: Promise<{ team: string }> }) {
  const { team: slug } = await params
  const team = getTeamBySlug(slug)

  if (!team) {
    notFound()
  }

  // Foto squadra se presente in public/, altrimenti l'immagine di ripiego.
  const teamPhoto = getTeamPhoto(team.name)
  const heroImage = existsSync(join(process.cwd(), "public", teamPhoto)) ? teamPhoto : team.image

  return <TeamDetailClient team={team} heroImage={heroImage} />
}
