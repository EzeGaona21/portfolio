import { AnalyticsMockup } from "@/components/mockups/AnalyticsMockup";
import { ConstructionMockup } from "@/components/mockups/ConstructionMockup";
import { FitnessMockup } from "@/components/mockups/FitnessMockup";
import { PharmaMockup } from "@/components/mockups/PharmaMockup";
import { SportsMockup } from "@/components/mockups/SportsMockup";
import type { ProjectMockupKind } from "@/data/projects";

/** Renderiza el mockup conceptual de un proyecto. */
export function ProjectMockup({ kind }: { kind: ProjectMockupKind }) {
  switch (kind) {
    case "analytics":
      return <AnalyticsMockup />;
    case "fitness":
      return <FitnessMockup />;
    case "pharma":
      return <PharmaMockup />;
    case "sports":
      return <SportsMockup />;
    case "construction":
      return <ConstructionMockup />;
  }
}
