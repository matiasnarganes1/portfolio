import {writeFileSync as write, readFileSync} from 'node:fs'
import {name, email, github, linkedin, site, borges, content} from './data.js'
import {resume} from './resume.js'
import {createHash} from 'node:crypto'
const version = path => createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,10)
const arrow='<span aria-hidden="true">↗</span>'
const download='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>'
function render(lang, root=false) {
 const {t,projects,jobs,demos}=content(lang)
 const base=root?'':'../'
 const cv='cv/CV_Matias_Narganes_'+lang.toUpperCase()+'.pdf'
 const title=name+' — '+t('Senior Full Stack Engineer','Desarrollador Full Stack Senior')+' · .NET & Angular'
 const description=t('Five years building .NET and Angular applications for fintech, employee benefits and culture. Based in Buenos Aires, Argentina.',
 'Cinco años desarrollando aplicaciones .NET y Angular para fintech, beneficios laborales y cultura. Vivo en Buenos Aires, Argentina.')
 const nav=[['work',t('Work','Proyectos')],['experience',t('Experience','Experiencia')],['about',t('About','Sobre mí')]]
 const label=t('Get in touch','Contacto')
 const linkList=nav.map(([id,text])=>`<a href="#${id}">${text}</a>`).join('')
 const visual=id=>({
 benefits:`<div class="panel"><b>Beneficios</b><small>Proyecto Sur　⌄</small><div class="chart-title">Consumos por día</div><strong>1.284</strong> <em>+ 12%</em>
 <div class="bars">${[45,62,36,78,68,42,32,61,74,58,96,86,46,40,62,84,70,88,100,55,32].map(n=>`<i style="height:${n}%"></i>`).join('')}</div></div>`,
 borges:`<img src="${base}assets/logo_blanco.png" alt="" width="1210" height="1951" loading="lazy">`,
 domu:`<div class="phone"><b>domu</b><small>Casa　⌄</small><div class="chart-title">Gastos del mes</div><strong>$ 348.250</strong><div class="ring"></div></div>`
 })[id]
 const project=p=>`<article class="${p.id}">
 <div class="preview" aria-hidden="true">${visual(p.id)}</div>
 <div class="project-info"><div class="meta">${p.type}${p.url?'':' · '+t('Illustrative UI','Vista ilustrativa')}</div>
 <h3>${p.title}</h3><p>${p.summary}</p><ul class="tags">${p.stack.map(s=>`<li>${s}</li>`).join('')}</ul>
 <details><summary><span>${t('Read case study','Ver caso de estudio')}</span><span>${t('Close case study','Cerrar caso')}</span></summary>
 ${[t('Challenge','Problema'),t('My approach','Cómo lo resolví'),t('Outcome','Resultado')].map((heading,i)=>`<h4>${heading}</h4><p>${[p.problem,p.decision,p.result][i]}</p>`).join('')}
 ${p.url?`<a class="accent" href="${borges}">${t('Visit website','Visitar sitio')} ${arrow}</a>`:''}</details></div></article>`
 const person={'@context':'https://schema.org','@type':'Person',name,jobTitle:t('Senior Full Stack Engineer','Desarrollador Full Stack Senior'),url:site+lang+'/',sameAs:[linkedin,github],knowsAbout:['C#','.NET','Angular','SQL Server','PostgreSQL']}
 const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${site}${lang}/">
${['en','es','x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${site}${l==='es'?'es':'en'}/">`).join('\n')}
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site}${lang}/">
<meta property="og:image" content="${site}assets/social.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/mark.svg">
<link rel="stylesheet" href="${base}assets/site.css?v=${version('assets/site.css')}">
<script type="application/ld+json">${JSON.stringify(person)}</script>
<script defer src="${base}assets/site.js?v=${version('assets/site.js')}"></script>
</head>
<body id="home">
<a class="skip" href="#main">${t('Skip to content','Saltar al contenido')}</a>
<header><div class="wrap top">
<a class="brand" href="#home" aria-label="${name}"><img src="${base}assets/mark.svg" alt="" width="32" height="32">MN<span>.</span></a>
<nav aria-label="${t('Main','Principal')}">${linkList}</nav>
<div class="lang">${['en','es'].map(l=>`<a lang="${l}" hreflang="${l}" ${lang===l?'aria-current="page"':''} href="${base}${l}/index.html">${l.toUpperCase()}</a>`).join('')}</div>
<a class="contact" href="#contact">${label} ${arrow}</a>
</div></header>
<main id="main" class="wrap">
<section class="hero">
<div><div class="status"><i></i>${t('Open to remote roles','Disponible para trabajo remoto')}</div>
<h1>Matías<br>Narganes<span>.</span></h1>
<p class="role">${person.jobTitle}</p>
<p class="intro">${t('I build business software with C#, .NET and Angular. Five years working across fintech, consulting and independent products.',
'Desarrollo software de gestión con C#, .NET y Angular. Llevo cinco años trabajando en fintech, consultoría y productos propios.')}</p>
<div class="actions"><a class="button" href="#work">${t('View work','Ver proyectos')} <span aria-hidden="true">↓</span></a><a class="button secondary" download href="${base}${cv}">${t('Download CV','Descargar CV')} ${download}</a></div>
</div>
<div class="art"><img fetchpriority="high" width="1200" height="1200" src="${base}assets/knot-1200.webp" srcset="${base}assets/knot-640.webp 640w, ${base}assets/knot-1200.webp 1200w" sizes="(max-width:760px) 78vw, (max-width:1200px) 44vw, 510px" alt="">
<div class="meta">Buenos Aires, AR　 /　 UTC−3</div></div>
</section>
<section id="work"><h2>${t('Selected work','Proyectos destacados')}<span>.</span></h2>
<div class="grid">${projects.map(project).join('')}</div></section>
<section id="experience"><h2>${t('Experience','Experiencia')}<span>.</span></h2>
${jobs.map(([company,dates,role,body])=>`<div class="job"><div class="meta">${dates}</div><div><h3>${company}</h3><b>${role}</b></div><p>${body}</p></div>`).join('')}
</section>
<section id="about" class="split"><div><h2>${t('About me','Sobre mí')}<span>.</span></h2>
<p>${t('I’m a developer based in Buenos Aires. I like working with the people who use the software, especially when a simple question like “Can I use this benefit today?” involves several business rules.',
'Soy desarrollador y vivo en Buenos Aires. Me gusta trabajar con quienes usan el software, sobre todo cuando detrás de una pregunta como “¿puedo usar este beneficio hoy?” hay varias reglas de negocio.')}</p>
<p>${t('I write acceptance criteria before implementing complex workflows. I use AI tools to explore edge cases and Playwright to check the resulting flows.',
'Escribo criterios de aceptación antes de implementar flujos complejos. Uso herramientas de IA para explorar casos límite y Playwright para verificar los recorridos.')}</p>
<p>${t('Spanish · Native　 /　 English · B2','Español · Nativo　 /　 Inglés · B2')}</p></div>
<div class="skills">${[['Backend','C# · ASP.NET Core · Entity Framework'],['Frontend','Angular · TypeScript · RxJS'],[t('Data','Datos'),'SQL Server · PostgreSQL · MySQL'],[t('Delivery & testing','Entrega y pruebas'),'Azure DevOps · GitHub Actions · Playwright']].map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join('')}</div></section>
<section><h2>${t('Side projects','Proyectos personales')}<span>.</span></h2>
${demos.map(([a,b,c])=>`<a class="demo" href="https://matiasnarganes1.github.io/${b}/"><strong>${a}</strong><span>${c}</span>${arrow}</a>`).join('')}</section>
<section id="contact"><h2>${t('Get in touch','Hablemos')}<span>.</span></h2>
<a class="mail" href="mailto:${email}">${email} ${arrow}</a>
<footer><a href="${linkedin}">LinkedIn ${arrow}</a><a href="${github}">GitHub ${arrow}</a><a href="#home">${t('Back to top','Volver arriba')} ↑</a></footer>
</section></main></body></html>\n`
 write((root?'':lang+'/')+'index.html',html)
 if(!root) write(cv,resume(lang))
}
render('en',true)
render('en')
render('es')
write('en.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>Matías Narganes</title><meta http-equiv="refresh" content="0;url=en/index.html"><a href="en/index.html">English portfolio</a></html>\n')
write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`)
write('sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}en/</loc></url><url><loc>${site}es/</loc></url></urlset>\n`)
