import { Hero } from "@/components/home/hero";
import { StatsCounter } from "@/components/home/stats-counter";
import { FeaturedAchievements } from "@/components/home/featured-achievements";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { AboutTeaser } from "@/components/home/about-teaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsCounter />
      <FeaturedProjects />
      <FeaturedAchievements />
      <AboutTeaser />
    </>
  );
}
