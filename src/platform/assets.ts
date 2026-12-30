/** URL de un archivo de `public/` respetando el base de Vite (web o nativo). */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
