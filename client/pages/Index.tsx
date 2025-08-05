import { useState, useEffect } from "react";
import ExportedDesign from "@/components/builder/exported-design";
import TestComponent from "@/components/test-component";
import { useAuth } from "@/hooks/use-auth";

export default function Index() {
  // Show your Builder.io exported design directly
  return <ExportedDesign />;
}
