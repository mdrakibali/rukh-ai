import { transportKey, type EndpointContext } from "../transport";
import { identifier } from "../validation";
import type { ProjectRecord, ProjectDetail } from "../work-types";

export const projectsEndpoints = {
  projects(signal?: AbortSignal) {
    return this[transportKey].json<{ items: ProjectRecord[] }>(
      "/api/v1/projects",
      { signal },
    );
  },

  project(id: string, signal?: AbortSignal) {
    return this[transportKey].json<ProjectDetail>(
      `/api/v1/projects/${identifier(id)}`,
      { signal },
    );
  },

  createProject(name: string, description: string, key: string) {
    return this[transportKey].json<ProjectRecord>("/api/v1/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ name, description }),
    });
  },

  editProject(id: string, name: string, description: string, revision: number) {
    return this[transportKey].json<ProjectRecord>(
      `/api/v1/projects/${identifier(id)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          expected_revision: revision,
        }),
      },
    );
  },

  linkProjectResource(
    id: string,
    resourceType: "conversation" | "document",
    resourceId: string,
    revision: number,
  ) {
    return this[transportKey].json<ProjectDetail>(
      `/api/v1/projects/${identifier(id)}/resources`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resource_type: resourceType,
          resource_id: identifier(resourceId),
          expected_revision: revision,
        }),
      },
    );
  },

  unlinkProjectResource(
    id: string,
    resourceType: "conversation" | "document",
    resourceId: string,
    revision: number,
  ) {
    return this[transportKey].json<ProjectDetail>(
      `/api/v1/projects/${identifier(id)}/resources/${resourceType}/${identifier(resourceId)}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision }),
      },
    );
  },

  deleteProject(id: string, revision: number) {
    return this[transportKey].json<{ message: string }>(
      `/api/v1/projects/${identifier(id)}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expected_revision: revision }),
      },
    );
  },
} satisfies ThisType<EndpointContext>;
