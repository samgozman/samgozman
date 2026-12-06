// One post with its Markdown body.
export default defineEventHandler(async (event) => {
  const post = await getPost(getRouterParam(event, 'slug') ?? '')
  if (!post) throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  return post
})
