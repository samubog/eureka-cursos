import { PDFDocument, StandardFonts } from 'pdf-lib'
import { createClient } from '@supabase/supabase-js'
import QRCode from 'qrcode'

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)

export default async function handler(req,res){
  try{
    const { user_name, user_id, course_id } = req.body
    if(!user_name || !course_id) return res.status(400).json({ error: 'user_name and course_id required' })
    // get course
    const { data: course } = await supabase.from('courses').select('*').eq('id', course_id).single()
    const cert_code = `EKA-${Date.now().toString(36)}`
    const pdfDoc = await PDFDocument.create()
    const page = pdfDoc.addPage([842,595]) // landscape A4 approx
    const helv = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
    page.drawText('CERTIFICADO EUREKA', { x:40, y:520, size:28, font:helv })
    page.drawText(`Nombre: ${user_name}`, { x:40, y:480, size:16 })
    page.drawText(`Curso: ${course.title}`, { x:40, y:460, size:14 })
    page.drawText(`Horas: ${course.hours}`, { x:40, y:440, size:12 })
    // QR
    const qrDataUrl = await QRCode.toDataURL(`https://eureka.app/verify/${cert_code}`)
    const qrImageBytes = qrDataUrl.split(',')[1]
    const qrImage = await pdfDoc.embedPng(Buffer.from(qrImageBytes,'base64'))
    page.drawImage(qrImage, { x:680, y:60, width:120, height:120 })
    const pdfBytes = await pdfDoc.save()
    // upload to supabase storage
    const { data, error } = await supabase.storage.from('certificates').upload(`certs/${cert_code}.pdf`, Buffer.from(pdfBytes), { contentType: 'application/pdf', upsert: true })
    await supabase.from('certificates').insert({ user_id, course_id, cert_code, hours: course.hours, pdf_url: data?.path })
    res.status(200).json({ ok:true, cert_code, url: data?.path })
  }catch(err){
    console.error(err)
    res.status(500).json({ error: err.message })
  }
}
