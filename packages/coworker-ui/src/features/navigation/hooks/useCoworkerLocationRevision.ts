import { useEffect, useState } from "react";
import { subscribeCoworkerLocation } from "../../../coworkerHistory";

export function useCoworkerLocationRevision() {
  const [locationRevision, setLocationRevision] = useState(0);
  useEffect(
    () => subscribeCoworkerLocation(() => setLocationRevision((n) => n + 1)),
    [],
  );
  return locationRevision;
}
