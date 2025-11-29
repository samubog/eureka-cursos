/**
 * Script para importar data/eureka_courses.csv a Supabase
 * Uso: export SUPABASE_URL=...; export SUPABASE_SERVICE_KEY=...; node scripts/import_courses.js
 */
const fs = require('fs')
const parse = require('csv-parse/lib/sync')
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_KEY
if(!supabaseUrl || !supabaseKey){ console.error('Set SUPABASE_URL and SUPABASE_SERVICE_KEY'); process.exit(1) }
const supabase = createClient(supabaseUrl, supabaseKey)

async function main(){
  const csv = fs.readFileSync('./data/eureka_courses.csv')
  const records = parse(csv, { columns:true, skip_empty_lines:true })
  for(const r of records){
    // ensure category
    let { data:cat } = await supabase.from('categories').select('id').eq('name', r.category).limit(1)
    let category_id
    if(cat && cat.length) category_id = cat[0].id
    else {
      let ins = await supabase.from('categories').insert({ name: r.category, slug: r.category.toLowerCase().replace(/\s+/g,'-') }).select()
      category_id = ins.data[0].id
    }
    await supabase.from('courses').insert({
      course_id: r.course_id,
      title: r.title,
      description: r.description,
      category_id,
      hours: parseInt(r.hours) || 1,
      modules: parseInt(r.modules) || 1,
      youtube_id: r.youtube_id
    })
    console.log('Inserted', r.course_id)
  }
  console.log('Done.')
}
main().catch(e=>console.error(e))
