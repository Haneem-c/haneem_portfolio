import { HoysArchitecture } from "./HoysArchitecture";
import { ChatFlowArchitecture } from "./ChatFlowArchitecture";
import { PadhanaArchitecture } from "./PadhanaArchitecture";

interface ProjectDiagramProps {
  type: "hoys" | "chatflow" | "padhana";
}

export function ProjectDiagram({ type }: ProjectDiagramProps) {
  switch (type) {
    case "hoys":
      return <HoysArchitecture />;
    case "chatflow":
      return <ChatFlowArchitecture />;
    case "padhana":
      return <PadhanaArchitecture />;
  }
}
