const assetUrls = import.meta.glob('./assets/**/*', {
  eager: true,
  query: '?url',
  import: 'default'
})
const assetPaths = Object.keys(assetUrls)

export function getAssetUrl(assetPath) {
  const normalizedPath = assetPath
    .replace(/\\/g, '/')
    .replace(/^\.\/+/, '')
  const assetUrl = assetUrls[`./${normalizedPath}`]

  if (typeof assetUrl !== 'string') {
    throw new Error(`No asset found at "${assetPath}".`)
  }

  return assetUrl
}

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
