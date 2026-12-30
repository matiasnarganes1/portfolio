export const name = 'Matías Narganes'
export const email = 'matiasnarganes1@gmail.com'
export const github = 'https://github.com/matiasnarganes1'
export const linkedin = 'https://www.linkedin.com/in/matiasnarganes/'
export const site = process.env.SITE_URL || 'https://matiasnarganes1.github.io/portfolio/'
export const borges = 'https://centroculturalborges.gob.ar/'

export function content(lang) {
  const t = (en, es) => lang === 'es' ? es : en
  const projects = [
    {
      id:'benefits', title:t('Meal benefits platform','Plataforma de viandas'),
      type:t('Enterprise software','Software empresarial'),
      stack:['Angular', 'ASP.NET Core', 'PostgreSQL'],
      summary:t('Three connected apps let HR teams assign meals, employees check balances and merchants record redemptions.',
        'Tres aplicaciones conectan a quienes asignan viandas, consultan su saldo y registran consumos.'),
      problem:t('An employee can have breakfast and lunch allowances for different periods. A single balance would hide which meals are available today.',
        'Una persona puede tener cupos de desayuno y almuerzo para distintos períodos. Un saldo único no permite saber qué puede consumir hoy.'),
      decision:t('I separated allocation rules from redemption records. HR manages assignments by period, while the merchant app checks eligibility at the point of service. I scoped permissions by organization and role.',
        'Separé las reglas de asignación del registro de consumos. RR. HH. administra los cupos por período y la aplicación del comercio valida el beneficio al atender. Definí permisos por organización y rol.'),
      result:t('An administrator can trace a redemption back to its allocation and review activity by merchant or project. The employee sees only their own allowances.',
        'El administrador puede rastrear un consumo hasta su asignación y revisar la actividad por comercio o proyecto. Cada empleado consulta sus propios cupos.')
    },
    {
      id:'borges', title:'Centro Cultural Borges', url:borges,
      type:t('Public website & CMS','Web pública y CMS'),
      stack:['Angular','.NET 8','MySQL'],
      summary:t('A public cultural calendar and a publishing workflow for the team behind exhibitions, concerts and workshops.',
        'Agenda cultural y herramientas de publicación para el equipo que organiza muestras, conciertos y talleres.'),
      problem:t('An exhibition can run for weeks, while a concert may happen just once. Repeating the same exhibition on every date made other events harder to find.',
        'Una muestra puede durar semanas y un concierto, una sola noche. Repetir la muestra en cada fecha dificultaba encontrar otras actividades.'),
      decision:t('I worked on event recurrence, date ordering and incremental loading across the API and Angular site. I also built editing tools for photos, videos and external links.',
        'Trabajé sobre las recurrencias, el orden por fecha y la carga incremental en la API y el sitio Angular. También desarrollé la edición de fotos, videos y enlaces externos.'),
      result:t('Editors can update the program and homepage media from the admin panel. Visitors can browse ongoing exhibitions without scrolling through repeated listings.',
        'El equipo puede actualizar la programación y el contenido multimedia de portada desde el panel. Los visitantes pueden recorrer muestras vigentes sin pasar por fichas repetidas.')
    },
    {
      id:'domu', title:'Domu', type:t('Personal product','Producto propio'),
      stack:['Angular','C#','Supabase'],
      summary:t('Shared expenses for people who manage more than one household.',
        'Gastos compartidos para quienes administran más de un hogar.'),
      problem:t('Switching households can leave a previous household’s totals on screen if the dashboard reuses cached data.',
        'Al cambiar de hogar, un panel que reutiliza datos de la caché puede seguir mostrando los totales del hogar anterior.'),
      decision:t('I included the household ID in cache keys, checked access on the API and cleared local state on sign-out. Expense updates invalidate the relevant summaries.',
        'Incluí el identificador del hogar en las claves de caché, validé el acceso en la API y limpié el estado local al cerrar sesión. Al editar gastos se invalidan los resúmenes afectados.'),
      result:t('The dashboard can reuse previously loaded data within a household while keeping balances separate across households.',
        'El panel puede reutilizar datos ya cargados dentro de un hogar y mantener los saldos separados entre hogares.')
    }
  ]
  const jobs = [
    ['Accenture','2023 — '+t('Present','Actualidad'),'Full Stack .NET Developer',
      t('I build and maintain enterprise features across Angular, C# APIs and SQL Server. I also troubleshoot production issues and walk teammates through changes in English.',
      'Desarrollo y mantengo funcionalidades empresariales en Angular, APIs en C# y SQL Server. También atiendo incidencias de producción y comparto cambios técnicos con el equipo en inglés.')],
    ['Crossbridge','2023','Full Stack .NET Developer',
      t('I maintained AngularJS and Angular applications, worked on an Ionic mobile client and reviewed requirements directly with the product owner in English.',
      'Mantuve aplicaciones en AngularJS y Angular, trabajé en la versión móvil con Ionic y revisé requisitos en inglés con el responsable del producto.')],
    ['IncluIT','2021 — 2023','Junior Full Stack Developer',
      t('I built features for a fintech application, connecting Angular screens to .NET services and SQL Server in an international team.',
      'Desarrollé funcionalidades para una aplicación fintech, conectando pantallas Angular con servicios .NET y SQL Server en un equipo internacional.')]
  ]
  const demos = [
    ['Movie Randomizer','movie-randomizer',t('Pick a film from your shortlist.','Elegí al azar una película de tu lista.')],
    ['Pack It','pack-it',t('Make a reusable packing checklist.','Armá una lista reutilizable para viajar.')],
    ['QR·IO','qr-io',t('Customize QR codes and export PNGs.','Personalizá códigos QR y exportalos a PNG.')]
  ]
  return {t, projects, jobs, demos}
}
