import { AnalyticsMockup } from "@/components/mockups/AnalyticsMockup";
import { FitnessMockup } from "@/components/mockups/FitnessMockup";
import { PharmaMockup } from "@/components/mockups/PharmaMockup";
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
  }
}
