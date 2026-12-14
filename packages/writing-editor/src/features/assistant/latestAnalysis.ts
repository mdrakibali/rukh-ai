export function createLatestAnalysisCoordinator<
  TSnapshot extends { requestId: number },
>(worker: (snapshot: TSnapshot, signal: AbortSignal) => Promise<void>) {
  let active: AbortController | null = null;
  let queued: TSnapshot | null = null;

  const drain = async () => {
    if (active || !queued) return;
    const snapshot = queued;
    queued = null;
    const controller = new AbortController();
    active = controller;
    try {
      await worker(snapshot, controller.signal);
    } finally {
      active = null;
      if (queued) void drain();
    }
  };

  return {
    enqueue(snapshot: TSnapshot) {
      queued = snapshot;
      active?.abort();
      void drain();
    },
    cancel() {
      queued = null;
      active?.abort();
    },
    get queued() {
      return queued;
    },
    get active() {
      return active !== null;
    },
  };
}
