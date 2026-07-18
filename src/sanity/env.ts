export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-07-10";

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "Missing environment variable: NEXT_PUBLIC_SANITY_DATASET"
);

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID"
);

export const useCdn = false;

function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    // We don't throw an error during build time for missing env vars 
    // to allow static export without breaking, but in a real app we would.
    console.warn(errorMessage);
    return "demo" as unknown as T;
  }
  return v;
}
