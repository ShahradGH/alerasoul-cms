import configPromise from '@payload-config'
import { getPayload } from 'payload'
import {
  compileQuarterlyMonographs,
  extractKeynoteDecks,
  extractTopologyAtlas,
  getVerificationLedgerSummary,
  isDeckVaultEnabled,
  mergeBlueprintsWithPublishedPosts,
  type PublishedPostLike,
} from '@/lib/blueprints'

export async function loadArchitectureHubData() {
  let posts: PublishedPostLike[] = []
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 250,
      depth: 1,
    })
    posts = res.docs as unknown as PublishedPostLike[]
  } catch {
    posts = []
  }

  const blueprints = mergeBlueprintsWithPublishedPosts(posts)
  const topologies = extractTopologyAtlas(blueprints, posts)
  const monographs = compileQuarterlyMonographs(posts)
  const decks = extractKeynoteDecks(posts)
  const verificationSummary = getVerificationLedgerSummary(blueprints)
  const deckVaultEnabled = isDeckVaultEnabled()

  return {
    blueprints,
    topologies,
    monographs,
    decks,
    verificationSummary,
    deckVaultEnabled,
  }
}
