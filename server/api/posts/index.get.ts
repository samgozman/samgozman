// Every post's metadata, newest first.
export default defineEventHandler(async () => (await getPosts()).map(toMeta))
