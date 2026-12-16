import { POSTS, type Post } from '~/data/posts'

export const useBlog = () => ({
  posts: POSTS,
  getBySlug: (slug: string): Post | undefined => POSTS.find((p) => p.slug === slug),
})
