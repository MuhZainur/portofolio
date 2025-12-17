import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
    projectId: 'w6ivsqd0', // User provided
    dataset: 'production',
    useCdn: true, // set to `false` to bypass the edge cache
    apiVersion: '2023-05-03', // use current date (YYYY-MM-DD) to target the latest API version
})

const builder = imageUrlBuilder(client)


export function urlFor(source) {
    if (!source) return null;
    return builder.image(source)
}

export const isValidProjectId = () => {
    const id = client.config().projectId;
    return id && id === 'w6ivsqd0';
}
