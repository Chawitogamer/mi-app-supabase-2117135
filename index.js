console.log('inicio')
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://pmvhwzbwuchszhldvuku.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBtdmh3emJ3dWNoc3pobGR2dWt1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4MjQyMzYsImV4cCI6MjA5NDQwMDIzNn0.9LXpDR54DHa526sRK_wFSMEAQ3GNYPerVIDMl-XyZ4k'
const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Nombre tipo')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()