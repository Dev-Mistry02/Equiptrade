import { createClient } from 'redis'
import { env } from '../config/env.js'

const memoryCache = new Map()
const DEFAULT_TTL_MS = 15 * 1000
let redisClient

async function getRedisClient() {
  if (!env.redisUrl) return undefined
  if (!redisClient) {
    redisClient = createClient({ url: env.redisUrl })
    redisClient.on('error', error => {
      console.warn('Redis cache unavailable:', error.message)
    })
  }
  if (!redisClient.isOpen) await redisClient.connect()
  return redisClient
}

export async function getCachedJson(key) {
  const cached = memoryCache.get(key)
  if (cached) {
    if (cached.expiresAt <= Date.now()) {
      memoryCache.delete(key)
    } else {
      return cached.value
    }
  }

  try {
    const client = await getRedisClient()
    if (!client) return undefined
    const value = await client.get(key)
    return value ? JSON.parse(value) : undefined
  } catch (error) {
    console.warn('Unable to read Redis cache:', error.message)
    return undefined
  }
}

export async function setCachedJson(key, value, ttlMs = DEFAULT_TTL_MS) {
  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlMs,
  })

  try {
    const client = await getRedisClient()
    if (client) await client.set(key, JSON.stringify(value), { PX: ttlMs })
  } catch (error) {
    console.warn('Unable to write Redis cache:', error.message)
  }
}

export async function invalidateApiCache() {
  memoryCache.clear()

  try {
    const client = await getRedisClient()
    if (client) {
      const keys = await client.keys('equipment:*')
      if (keys.length) await client.del(keys)
    }
  } catch (error) {
    console.warn('Unable to invalidate Redis cache:', error.message)
  }
}
