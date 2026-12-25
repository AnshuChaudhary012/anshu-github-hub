import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { getAllProjects, getProfile } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const [{ projects, source, syncedAt }, profile] = await Promise.all([
    getAllProjects(),
    getProfile(),
  ]);

  const liveCount = projects.filter((p) => Boolean(p.homepageUrl)).length;
  const languageCount = new Set(
    projects.map((p) => p.language).filter((l) => l !== "Other")
  ).size;
  const totalStars = projects.reduce((sum, p) => sum + p.stars, 0);

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar
        username={profile.login}
        profileUrl={profile.html_url}
        repoCount={projects.length}
      />
      <main className="flex-1">
        <Hero
          profile={profile}
          source={source}
          stats={{
            totalRepos: projects.length,
            liveCount,
            languageCount,
            totalStars,
          }}
        />
        <ProjectsExplorer projects={projects} />
      </main>
      <Footer profile={profile} source={source} syncedAt={syncedAt} />
    </div>
  );
}
