/**
 * Recursively adds `_id` alongside Prisma `id` fields so existing frontend
 * components expecting `_id` work seamlessly during the Mongo -> Postgres transition.
 */
export function withMongoId<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => withMongoId(item)) as unknown as T
  }
  if (value && typeof value === "object" && !(value instanceof Date)) {
    const record = value as Record<string, unknown>
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(record)) {
      out[k] = withMongoId(v)
    }
    if (typeof record.id === "string" && !("_id" in out)) {
      out._id = record.id
    }
    return out as T
  }
  return value
}
