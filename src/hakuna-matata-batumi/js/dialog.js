// iPhone до iOS 15.4 не знает окна <dialog>: даём ему те же open, showModal и close
export function initDialogs() {
  if (document.createElement('dialog').showModal) return
  document.documentElement.classList.add('nodialog')
  document.querySelectorAll('dialog').forEach((d) => {
    Object.defineProperty(d, 'open', { get: () => d.hasAttribute('open') })
    d.showModal = () => d.setAttribute('open', '')
    d.close = () => { d.removeAttribute('open'); d.dispatchEvent(new Event('close')) }
  })
}
