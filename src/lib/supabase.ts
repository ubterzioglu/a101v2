import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      guides: {
        Row: {
          id: string
          title: string
          slug: string
          content: string
          category: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          content: string
          category: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          content?: string
          category?: string
          created_at?: string
          updated_at?: string
        }
      }
      doctors: {
        Row: {
          id: string
          name: string
          specialty: string
          city: string
          speaks_turkish: boolean
          phone: string
          address: string
          rating: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          specialty: string
          city: string
          speaks_turkish: boolean
          phone: string
          address: string
          rating?: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          specialty?: string
          city?: string
          speaks_turkish?: boolean
          phone?: string
          address?: string
          rating?: number
          created_at?: string
        }
      }
    }
  }
}
