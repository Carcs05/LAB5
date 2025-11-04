// supabase.js
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://bmhkxethepmufjdyaozl.supabase.co'   // replace this
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtaGt4ZXRoZXBtdWZqZHlhb3psIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxMjEwNjgsImV4cCI6MjA3NzY5NzA2OH0.zxxcLd3-8NZvh-_MhRGn2DBflLsBTT_a6R0ybppHT60'                     // replace this

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
