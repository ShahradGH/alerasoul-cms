import type { Payload } from 'payload'

export interface CategoryDocLike {
  id: number | string
  name: string
  slug: string
}

export interface CategoryWithCount {
  cat: CategoryDocLike
  count: number | null
}

/**
 * Filters out categories with zero published posts when Payload's count() API
 * is available, returning live published counts for non-empty pills.
 * Falls back gracefully when unit-test mocks only implement payload.find().
 */
export async function filterNonEmptyCategories(
  payload: Payload,
  categories: CategoryDocLike[],
): Promise<CategoryWithCount[]> {
  if (typeof payload.count !== 'function') {
    return categories.map((cat): CategoryWithCount => ({ cat, count: null }))
  }

  const counted: CategoryWithCount[] = await Promise.all(
    categories.map(async (cat): Promise<CategoryWithCount> => {
      try {
        const res = await payload.count({
          collection: 'posts',
          where: {
            and: [
              { status: { equals: 'published' } },
              { categories: { equals: cat.id } },
            ],
          },
        })
        return { cat, count: typeof res?.totalDocs === 'number' ? res.totalDocs : null }
      } catch {
        return { cat, count: null }
      }
    }),
  )

  return counted.filter((item) => item.count === null || item.count > 0)
}
