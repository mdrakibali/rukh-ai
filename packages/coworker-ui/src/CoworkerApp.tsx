import { ErrorBoundary } from "@rukh/design-system";
import CoworkerGate from "./CoworkerGate";


export default function App() {
  return (
    <ErrorBoundary>
      <div className="rukh-coworker-app">
        <CoworkerGate />
      </div>
    </ErrorBoundary>
  );
}
