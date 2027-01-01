const assetPaths = Object.keys(import.meta.glob('./assets/**/*'))

export function chooseRandomAssetEntry(directory, type = 'any') {
  const normalizedDirectory = directory
    .replace(/\\/g, '/')
    .replace(/^\.\/+/, '')
    .replace(/\/+$/, '')
  const prefix = `${normalizedDirectory}/`
  const entries = new Map()

  for (const assetPath of assetPaths) {
    const relativePath = assetPath.replace(/^\.\//, '')
    if (!relativePath.startsWith(prefix)) continue

    const childPath = relativePath.slice(prefix.length)
    const [name, ...remainingPath] = childPath.split('/')
    const entryType = remainingPath.length > 0 ? 'directory' : 'file'

    if (type !== 'any' && type !== entryType) continue

    entries.set(`${entryType}:${name}`, {
      name,
      path: `${prefix}${name}`,
      type: entryType
    })
  }

  const candidates = [...entries.values()]
  if (candidates.length === 0) {
    throw new Error(`No ${type} entries found under "${directory}".`)
  }

  return candidates[Math.floor(Math.random() * candidates.length)]
}
