// Выбор посетителя, общий для страницы и окна записи: салон и кофе
import { SALON } from './config.js?v=15'

const subs = []
export const choice = { branch: SALON.branches[0].id, coffee: false }
export const onChoice = (fn) => { subs.push(fn) }
export const choose = (part) => { Object.assign(choice, part); subs.forEach((fn) => fn(part)) }
export const branch = () => SALON.branches.find((b) => b.id === choice.branch)
