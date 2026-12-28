// Что во что входит. Состав взят из описания услуг прайса-образца: inc — эти услуги уже внутри
import { MAIN, EXTRA, GUARD, ONE } from './services.js'

const ALL = [...MAIN, GUARD, ...EXTRA]
const BASE = ['cut', 'hyg', 'shed', 'wire'] // основа SPA-дня: одна, на выбор
export const byId = (id) => ALL.find((s) => s.id === id)
export const fits = (S, list) => list.filter((s) => !s.for || s.for.includes(S.pet[2]))

export const bases = (S) => fits(S, MAIN).filter((s) => BASE.includes(s.id))
// Основа: что нажали внутри SPA, иначе что было отмечено до него, иначе первая для этой породы
export const base = (S) => { const b = bases(S); return b.find((s) => s.id === S.base) || b.find((s) => S.pick.has(s.id)) || b[0] }

// Какая из отмеченных услуг уже включает эту. SPA первым: в его строке виден весь состав
export const cover = (S, id) => ['spa', ...S.pick].filter((p) => S.pick.has(p) && p !== id).map(byId).find((p) => p.inc?.includes(id))
// В заявку идёт без повторов. Отметки при этом не стираем: сняли SPA — прежний выбор на месте
// «Питомец волнуется» — не услуга, а сведения о питомце
export const chosen = (S) => fits(S, ALL).filter((s) => s.id !== 'calm' && S.pick.has(s.id) && !cover(S, s.id))
// Состав SPA-дня, кроме основы
export const inside = () => byId('spa').inc.filter((id) => !BASE.includes(id)).map(byId)

export function toggle(S, id, on) {
  if (!on) { S.pick.delete(id); if (id === 'spa') S.base = ''; return }
  ONE.filter((g) => g.includes(id)).flat().forEach((x) => S.pick.delete(x))
  S.pick.add(id)
}
