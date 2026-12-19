export interface FeaturedProject {
  slug: string;
  title: string;
  context: string;
  summary: string;
  repository: string;
  stack: readonly string[];
  workflow: string;
  tradeoff: string;
  limitations: string;
}

export const featuredProjects: readonly FeaturedProject[] = [
  {
    slug: "deepfake-x",
    title: "DEEPFAKE X",
    context: "Aarambh Hackathon · Team prototype",
    summary: "Explores how to show the evidence behind suspicious edits in images, video, audio and PDFs.",
    repository: "https://github.com/LostEmperor08/xDeepFake",
    stack: ["Python", "FastAPI", "React", "TypeScript"],
    workflow: "A React client sends a file to a FastAPI backend. The backend routes it by media type and returns a report that explains which indicators it found.",
    tradeoff: "The project keeps detector scores separate from the overall risk assessment. This makes the report easier to interpret without presenting an uncalibrated score as a probability.",
    limitations: "The report points out signals worth reviewing; it does not establish whether a file is authentic. See the repository for setup, supported inputs and team credits.",
  },
  {
    slug: "chakravyuh-setu",
    title: "Chakravyuh SETU",
    context: "Smart India Hackathon · Team prototype",
    summary: "Helps investigators follow transfers from a reported wallet and identify possible exchange endpoints.",
    repository: "https://github.com/LostEmperor08/SIH26183",
    stack: ["Python", "FastAPI", "Blockchain analytics"],
    workflow: "The prototype connects transfer data across hops and surfaces possible exchange matches for an investigator to review.",
    tradeoff: "The project separates wallet risk, relevance to the case and confidence in the exchange match. A relevant transfer is not automatically suspicious, and a match is not proof of ownership.",
    limitations: "Results depend on data coverage and the quality of the exchange labels. This is a hackathon prototype, not a deployed investigative service. See the repository for setup and team credits.",
  },
];
