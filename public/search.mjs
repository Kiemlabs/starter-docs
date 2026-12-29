export function matches(text, query) {
  return query.trim().toLowerCase().split(/\s+/).every(word => text.includes(word))
}

if (typeof document !== 'undefined') {
  const field = document.querySelector('#query')
  const links = document.querySelectorAll('nav a')
  function search() {
    let count = 0
    for (const link of links) {
      link.hidden = !matches(link.dataset.terms, field.value)
      if (!link.hidden) count++
    }
    document.querySelector('#results').textContent = !field.value.trim() ? ''
      : count === 1 ? '1 chapter' : count ? count + ' chapters' : 'No matches. Try “gap”.'
  }
  field.addEventListener('input', search)
  document.querySelector('#search').hidden = false
  search()
}
