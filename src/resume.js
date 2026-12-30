import {name, email, linkedin, github, content} from './data.js'

// Single-page A4, standard PDF fonts, selectable text in reading order.
export function resume(lang) {
  const {t, jobs, projects} = content(lang)
  const ink='0.09 0.14 0.17', green='0.03 0.36 0.29'
  let y=782, stream=''
  const line=(text,size=11,bold=false,color=ink)=>{
    const safe=text.replaceAll('—','-').replaceAll('’',"'").replaceAll(/[()\\]/g,'\\$&')
    if (/[^\x20-\xff]/.test(safe)) throw Error('Unsupported character: '+safe)
    stream+=`BT /${bold?'B':'R'} ${size} Tf ${color} rg 46 ${y} Td (${safe}) Tj ET\n`
    y-=size+4
  }
  function paragraph(text) {
    let row=''
    for(const word of text.split(' ')){
      if(row.length+word.length>91){line(row);row=''}
      row=(row+' '+word).trim()
    }
    line(row)
  }
  function heading(text) {
    y-=12
    line(text,12,true,green)
    stream+=`0.78 0.83 0.82 RG 46 ${y+10} m 549 ${y+10} l S\n`
    y-=6
  }
  line(name,26,true)
  line(t('Senior Full Stack Developer','Desarrollador Full Stack Senior')+'   /   .NET + Angular',14,true,green)
  line('Buenos Aires, Argentina (UTC-3)   |   '+email)
  line([linkedin,github].map(url=>url.replace(/^https:\/\/(www\.)?/,'')).join('   |   '))
  y-=6
  paragraph(t('Five years building and supporting business applications in fintech and consulting. I work across Angular interfaces, C# services and relational databases.',
    'Cinco años de experiencia en desarrollo y soporte de aplicaciones para fintech y consultoría. Trabajo con interfaces en Angular, servicios en C# y bases de datos relacionales.'))
  heading(t('EXPERIENCE','EXPERIENCIA'))
  for(const [company,dates,role,body] of jobs) {
    line([company,role,dates].join('   |   '),11,true)
    paragraph(body)
    y-=6
  }
  heading(t('SELECTED WORK','PROYECTOS DESTACADOS'))
  for(const p of projects) {
    line(p.title+'   /   '+p.stack.join(', '),11,true)
    paragraph(p.summary+" "+p.decision)
    y-=6
  }
  heading(t('SKILLS & EDUCATION','TECNOLOGÍAS Y FORMACIÓN'))
  line('C#, .NET, Entity Framework, Angular, TypeScript, SQL Server, PostgreSQL, MySQL')
  line('Azure DevOps, Git, GitHub Actions, Playwright')
  line('Coderhouse   /   Front End Angular Developer   /   2023')
  line(t('Spanish (native)   |   English (B2)','Español (nativo)   |   Inglés (B2)'))
  if(y<20) throw Error('Resume overflow: '+y)
  const font=style=>`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica${style} /Encoding /WinAnsiEncoding >>`
  const objects=[
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 4 0 R /B 5 0 R >> >> /Contents 6 0 R >>',
    font(''),font('-Bold'),`<< /Length ${stream.length} >>\nstream\n${stream}endstream`
  ]
  let pdf='%PDF-1.4\n',xref='0000000000 65535 f \n'
  for(const [i,object] of objects.entries()){
    xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n'
    pdf+=`${i+1} 0 obj\n${object}\nendobj\n`
  }
  const count=objects.length+1
  return Buffer.from(pdf+`xref\n0 ${count}\n${xref}trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${pdf.length}\n%%EOF\n`,'latin1')
}
