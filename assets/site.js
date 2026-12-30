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
