const legacy = { '#projects':'#work' }
function syncLanguageLinks() {
  if (location.hash === '#projects') {
    location.replace(legacy[location.hash])
    return
  }
  for (const link of document.querySelectorAll('.lang a')) link.hash = location.hash
}
syncLanguageLinks()
window.addEventListener('hashchange', syncLanguageLinks)

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
for (const panel of document.querySelectorAll('details')) {
  const trigger = panel.querySelector('summary')
  let animation
  trigger.addEventListener('click', event => {
    if (reducedMotion.matches || !panel.animate) return
    event.preventDefault()
    const opening = !panel.open || panel.classList.contains('closing')
    const start = panel.getBoundingClientRect().height
    if (animation) {
      animation.onfinish = null
      animation.cancel()
    }
    panel.open = true
    panel.classList.toggle('closing', !opening)
    const end = (opening ? panel : trigger).getBoundingClientRect().height
    animation = panel.animate(
      [{ height: start + 'px', overflow: 'clip' }, { height: end + 'px', overflow: 'clip' }],
      { fill: 'both', duration: opening ? 320 : 240, easing: 'cubic-bezier(.22,.8,.3,1)' }
    )
    animation.onfinish = () => {
      panel.open = opening
      animation.cancel()
      panel.classList.remove('closing')
      animation = undefined
    }
  })
  reducedMotion.addEventListener('change', () => animation?.finish())
}
