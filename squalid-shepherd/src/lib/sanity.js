import { createClient } from "@sanity/client";

export const client = createClient({
    projectId: 'mu3z8lm0',
    dataset: 'production',
    apiVersion: '2026-04-20',
    useCdn: true
});