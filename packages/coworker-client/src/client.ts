import { workspaceEndpoints } from "./endpoints/workspace";
import { conversationsEndpoints } from "./endpoints/conversations";
import { projectsEndpoints } from "./endpoints/projects";
import { flyEndpoints } from "./endpoints/fly";
import { githubEndpoints } from "./endpoints/github";
import { connectionsEndpoints } from "./endpoints/connections";
import { browserEndpoints } from "./endpoints/browser";
import { sandboxEndpoints } from "./endpoints/sandbox";
import { actionsEndpoints } from "./endpoints/actions";
import { transactionsEndpoints } from "./endpoints/transactions";
import { negotiationsEndpoints } from "./endpoints/negotiations";
import { goalsEndpoints } from "./endpoints/goals";
import { automationsEndpoints } from "./endpoints/automations";
import { notificationsEndpoints } from "./endpoints/notifications";
import { memoryEndpoints } from "./endpoints/memory";
import { agentsEndpoints } from "./endpoints/agents";
import { documentsEndpoints } from "./endpoints/documents";
import { tasksEndpoints } from "./endpoints/tasks";
import { transportKey, WorkspaceTransport } from "./transport";

export { isTextArtifact } from "./endpoints/documents";
export { parseProgress, pause, terminal } from "./endpoints/tasks";
export { trustedBase, WorkspaceError } from "./transport";
export { sourceLink } from "./validation";

export class CoworkerClient {
  readonly [transportKey]: WorkspaceTransport;

  constructor(base: string, getToken: () => Promise<string | null>) {
    this[transportKey] = new WorkspaceTransport(base, getToken);
  }
}

const endpoints = {
  ...workspaceEndpoints,
  ...conversationsEndpoints,
  ...projectsEndpoints,
  ...flyEndpoints,
  ...githubEndpoints,
  ...connectionsEndpoints,
  ...browserEndpoints,
  ...sandboxEndpoints,
  ...actionsEndpoints,
  ...transactionsEndpoints,
  ...negotiationsEndpoints,
  ...goalsEndpoints,
  ...automationsEndpoints,
  ...notificationsEndpoints,
  ...memoryEndpoints,
  ...agentsEndpoints,
  ...documentsEndpoints,
  ...tasksEndpoints,
};
type Endpoints = typeof endpoints;

export interface CoworkerClient extends Endpoints {}

// Preserve the class prototype and its method descriptors for existing callers.
for (const [name, method] of Object.entries(endpoints)) {
  Object.defineProperty(CoworkerClient.prototype, name, {
    value: method,
    configurable: true,
    writable: true,
  });
}
