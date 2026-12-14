import { ErrorBoundary } from "@rukh/design-system";
import CoworkerGate from "./CoworkerGate";


export default function App() {
  return (
    <ErrorBoundary>
      <div className="rukh-coworker-app min-h-screen bg-background font-sans text-foreground antialiased">
        <CoworkerGate />
      </div>
    </ErrorBoundary>
  );
}
