export interface Review {
  id: string
  name: string
  rating: number
  comment: string
  date: string
}

// Seed reviews shown for every product until the backend provides real ones.
export const SEED_REVIEWS: Review[] = [
  { id: 's1', name: 'Mona', rating: 5, comment: 'Beautiful quality and it arrived quickly. Will order again.', date: '2026-10-02' },
  { id: 's2', name: 'Alex', rating: 4, comment: 'Looks great, exactly like the photos. Packaging could be better.', date: '2026-09-18' },
  { id: 's3', name: 'Hana', rating: 5, comment: 'My new favourite. Lasts all day and the colour is perfect.', date: '2026-08-27' },
]
