import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

const client = createClient({
    projectId: 'mu3z8lm0',
    dataset: 'production',
    apiVersion: '2026-04-20',
    useCdn: true
});

const builder = createImageUrlBuilder(client);

export function urlFor(source) {
    return builder.image(source);
}