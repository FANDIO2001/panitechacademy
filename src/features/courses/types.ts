export interface Course {
  id: string
  title: string
  description: string
  price: number
  instructorId: string
  categoryId: string
  status: 'draft' | 'active' | 'pending'
}
