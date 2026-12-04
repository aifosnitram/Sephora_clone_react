import makeup from './makeup.json'
import skincare from './skincare.json'
import perfume from './perfume.json'
import champus from './champus.json'
import cepillos from './cepillos.json'

export const DATA = { makeup, skincare, perfume, champus, cepillos }

// every product of every category in one array, each one keeps its categoria
export const TODOS = Object.entries(DATA).flatMap(([slug, obj]) =>
  (obj[slug] ?? []).map((p) => p)
)