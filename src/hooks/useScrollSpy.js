import { useEffect, useState } from 'react'

export function useScrollSpy(ids, offset = 120) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    function handleScroll() {
      const scrollPos = window.scrollY + offset
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      let current = ids[0]

      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos) {
          current = id
        }
      }

      setActiveId(atBottom ? ids[ids.length - 1] : current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [ids, offset])

  return activeId
}
