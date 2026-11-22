export type PageItem = number | 'start-ellipsis' | 'end-ellipsis'


export function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }
  
  if (page <= 3) return [1, 2, 3, 'end-ellipsis', totalPages]
  
  if (page >= totalPages - 2) {
    return [1, 'start-ellipsis', totalPages - 2, totalPages - 1, totalPages]
  }
  
  return [1, 'start-ellipsis', page, 'end-ellipsis', totalPages]
}