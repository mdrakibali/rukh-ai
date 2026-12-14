// ../../packages/coworker-ui/src/authConfig.test.ts
import test from "node:test";
import assert from "node:assert/strict";

// ../../packages/coworker-ui/src/authConfig.ts
function publicAuthConfig(url, key) {
  if (!url || !key || !url.startsWith("https://") || key.startsWith("sb_secret_"))
    return false;
  try {
    const endpoint = new URL(url);
    if (endpoint.username || endpoint.password || endpoint.search || endpoint.hash || endpoint.pathname !== "/")
      return false;
    if (key.startsWith("sb_publishable_")) return true;
    const payload = JSON.parse(
      atob(key.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );
    return payload.role === "anon";
  } catch {
    return false;
  }
}

// ../../packages/coworker-ui/src/authConfig.test.ts
test("browser identity rejects secret keys and credential-bearing origins", () => {
  assert.equal(
    publicAuthConfig("https://identity.test", "sb_publishable_test"),
    true
  );
  assert.equal(
    publicAuthConfig("https://identity.test", "sb_secret_test"),
    false
  );
  assert.equal(
    publicAuthConfig(
      "https://user:secret@identity.test",
      "sb_publishable_test"
    ),
    false
  );
  const token = (role) => "header." + btoa(JSON.stringify({ role })) + ".signature";
  assert.equal(publicAuthConfig("https://identity.test", token("anon")), true);
  assert.equal(
    publicAuthConfig("https://identity.test", token("service_role")),
    false
  );
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vcGFja2FnZXMvY293b3JrZXItdWkvc3JjL2F1dGhDb25maWcudGVzdC50cyIsICIuLi8uLi8uLi9wYWNrYWdlcy9jb3dvcmtlci11aS9zcmMvYXV0aENvbmZpZy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHRlc3QgZnJvbSBcIm5vZGU6dGVzdFwiO1xuaW1wb3J0IGFzc2VydCBmcm9tIFwibm9kZTphc3NlcnQvc3RyaWN0XCI7XG5pbXBvcnQgeyBwdWJsaWNBdXRoQ29uZmlnIH0gZnJvbSBcIi4vYXV0aENvbmZpZ1wiO1xuXG50ZXN0KFwiYnJvd3NlciBpZGVudGl0eSByZWplY3RzIHNlY3JldCBrZXlzIGFuZCBjcmVkZW50aWFsLWJlYXJpbmcgb3JpZ2luc1wiLCAoKSA9PiB7XG4gIGFzc2VydC5lcXVhbChcbiAgICBwdWJsaWNBdXRoQ29uZmlnKFwiaHR0cHM6Ly9pZGVudGl0eS50ZXN0XCIsIFwic2JfcHVibGlzaGFibGVfdGVzdFwiKSxcbiAgICB0cnVlLFxuICApO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgcHVibGljQXV0aENvbmZpZyhcImh0dHBzOi8vaWRlbnRpdHkudGVzdFwiLCBcInNiX3NlY3JldF90ZXN0XCIpLFxuICAgIGZhbHNlLFxuICApO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgcHVibGljQXV0aENvbmZpZyhcbiAgICAgIFwiaHR0cHM6Ly91c2VyOnNlY3JldEBpZGVudGl0eS50ZXN0XCIsXG4gICAgICBcInNiX3B1Ymxpc2hhYmxlX3Rlc3RcIixcbiAgICApLFxuICAgIGZhbHNlLFxuICApO1xuICBjb25zdCB0b2tlbiA9IChyb2xlKSA9PlxuICAgIFwiaGVhZGVyLlwiICsgYnRvYShKU09OLnN0cmluZ2lmeSh7IHJvbGUgfSkpICsgXCIuc2lnbmF0dXJlXCI7XG4gIGFzc2VydC5lcXVhbChwdWJsaWNBdXRoQ29uZmlnKFwiaHR0cHM6Ly9pZGVudGl0eS50ZXN0XCIsIHRva2VuKFwiYW5vblwiKSksIHRydWUpO1xuICBhc3NlcnQuZXF1YWwoXG4gICAgcHVibGljQXV0aENvbmZpZyhcImh0dHBzOi8vaWRlbnRpdHkudGVzdFwiLCB0b2tlbihcInNlcnZpY2Vfcm9sZVwiKSksXG4gICAgZmFsc2UsXG4gICk7XG59KTtcbiIsICIvKiogQnJvd3NlciBpZGVudGl0eSBjb25maWd1cmF0aW9uIGFjY2VwdHMgb25seSBwdWJsaXNoYWJsZSAvIGxlZ2FjeSBhbm9uIGtleXMuICovXG5leHBvcnQgZnVuY3Rpb24gcHVibGljQXV0aENvbmZpZyhcbiAgdXJsOiBzdHJpbmcgfCB1bmRlZmluZWQsXG4gIGtleTogc3RyaW5nIHwgdW5kZWZpbmVkLFxuKTogYm9vbGVhbiB7XG4gIGlmIChcbiAgICAhdXJsIHx8XG4gICAgIWtleSB8fFxuICAgICF1cmwuc3RhcnRzV2l0aChcImh0dHBzOi8vXCIpIHx8XG4gICAga2V5LnN0YXJ0c1dpdGgoXCJzYl9zZWNyZXRfXCIpXG4gIClcbiAgICByZXR1cm4gZmFsc2U7XG4gIHRyeSB7XG4gICAgY29uc3QgZW5kcG9pbnQgPSBuZXcgVVJMKHVybCk7XG4gICAgaWYgKFxuICAgICAgZW5kcG9pbnQudXNlcm5hbWUgfHxcbiAgICAgIGVuZHBvaW50LnBhc3N3b3JkIHx8XG4gICAgICBlbmRwb2ludC5zZWFyY2ggfHxcbiAgICAgIGVuZHBvaW50Lmhhc2ggfHxcbiAgICAgIGVuZHBvaW50LnBhdGhuYW1lICE9PSBcIi9cIlxuICAgIClcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICBpZiAoa2V5LnN0YXJ0c1dpdGgoXCJzYl9wdWJsaXNoYWJsZV9cIikpIHJldHVybiB0cnVlO1xuICAgIGNvbnN0IHBheWxvYWQgPSBKU09OLnBhcnNlKFxuICAgICAgYXRvYihrZXkuc3BsaXQoXCIuXCIpWzFdLnJlcGxhY2UoLy0vZywgXCIrXCIpLnJlcGxhY2UoL18vZywgXCIvXCIpKSxcbiAgICApO1xuICAgIHJldHVybiBwYXlsb2FkLnJvbGUgPT09IFwiYW5vblwiO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxPQUFPLFVBQVU7QUFDakIsT0FBTyxZQUFZOzs7QUNBWixTQUFTLGlCQUNkLEtBQ0EsS0FDUztBQUNULE1BQ0UsQ0FBQyxPQUNELENBQUMsT0FDRCxDQUFDLElBQUksV0FBVyxVQUFVLEtBQzFCLElBQUksV0FBVyxZQUFZO0FBRTNCLFdBQU87QUFDVCxNQUFJO0FBQ0YsVUFBTSxXQUFXLElBQUksSUFBSSxHQUFHO0FBQzVCLFFBQ0UsU0FBUyxZQUNULFNBQVMsWUFDVCxTQUFTLFVBQ1QsU0FBUyxRQUNULFNBQVMsYUFBYTtBQUV0QixhQUFPO0FBQ1QsUUFBSSxJQUFJLFdBQVcsaUJBQWlCLEVBQUcsUUFBTztBQUM5QyxVQUFNLFVBQVUsS0FBSztBQUFBLE1BQ25CLEtBQUssSUFBSSxNQUFNLEdBQUcsRUFBRSxDQUFDLEVBQUUsUUFBUSxNQUFNLEdBQUcsRUFBRSxRQUFRLE1BQU0sR0FBRyxDQUFDO0FBQUEsSUFDOUQ7QUFDQSxXQUFPLFFBQVEsU0FBUztBQUFBLEVBQzFCLFFBQVE7QUFDTixXQUFPO0FBQUEsRUFDVDtBQUNGOzs7QUQxQkEsS0FBSyx1RUFBdUUsTUFBTTtBQUNoRixTQUFPO0FBQUEsSUFDTCxpQkFBaUIseUJBQXlCLHFCQUFxQjtBQUFBLElBQy9EO0FBQUEsRUFDRjtBQUNBLFNBQU87QUFBQSxJQUNMLGlCQUFpQix5QkFBeUIsZ0JBQWdCO0FBQUEsSUFDMUQ7QUFBQSxFQUNGO0FBQ0EsU0FBTztBQUFBLElBQ0w7QUFBQSxNQUNFO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUNBLFFBQU0sUUFBUSxDQUFDLFNBQ2IsWUFBWSxLQUFLLEtBQUssVUFBVSxFQUFFLEtBQUssQ0FBQyxDQUFDLElBQUk7QUFDL0MsU0FBTyxNQUFNLGlCQUFpQix5QkFBeUIsTUFBTSxNQUFNLENBQUMsR0FBRyxJQUFJO0FBQzNFLFNBQU87QUFBQSxJQUNMLGlCQUFpQix5QkFBeUIsTUFBTSxjQUFjLENBQUM7QUFBQSxJQUMvRDtBQUFBLEVBQ0Y7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
