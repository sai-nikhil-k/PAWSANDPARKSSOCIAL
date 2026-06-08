/** Simulates network latency for mock API calls. */
export function delay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Wraps a mock response with a realistic async boundary. */
export async function mockFetch<T>(data: T, latencyMs = 400): Promise<T> {
  await delay(latencyMs)
  return structuredClone(data) as T
}
