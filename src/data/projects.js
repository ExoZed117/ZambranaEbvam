// Single source for project facts. `art` is the cover index in ProjectArt; copy lives in LanguageContext.
export const PROJECTS = [
  {
    key: 'shield', art: 0, stack: 'React / Node.js / Express / MongoDB / Android Studio',
    links: [
      { label: 'Panel Web', url: 'https://github.com/Zambrana-Ebvam/PoliciaBolivia.git' },
      { label: 'App Policial', url: 'https://github.com/Zambrana-Ebvam/PoliciaBolivia-App.git' },
      { label: 'Backend API', url: 'https://github.com/Zambrana-Ebvam/PolBol-BackEnd.git' },
    ],
  },
  { key: 'wiltech', art: 1, stack: 'Frontend / Backend / Base de Datos', links: [{ label: 'Repositorio', url: 'https://github.com/ExoZed117/Wiltech-Web---Front.git' }] },
  { key: 'panic', art: 2, stack: 'Full Stack (Front + Back)', links: [] },
  { key: 'nursing', art: 3, stack: 'C# / ASP.NET Core MVC / Entity Framework Core / SQL Server', links: [{ label: 'Repositorio', url: 'https://github.com/Zambrana-Ebvam/PRI-24-COL-ENFERMERIA.git' }] },
  { key: 'loop', art: 4, stack: 'Frontend Development', links: [{ label: 'Repositorio', url: 'https://github.com/Zambrana-Ebvam/PR-25-LoopShare.git' }] },
  { key: 'kaypikani', art: 5, stack: 'Frontend Development', links: [{ label: 'Visitar Web', url: 'https://kaypikani.com' }] },
  { key: 'osdav', art: 6, stack: 'Frontend', links: [{ label: 'Repositorio', url: 'https://github.com/elobli/Pagina-Osdav.git' }] },
  {
    key: 'prediletta', art: 7, stack: 'React / Vite / UI Design',
    links: [
      { label: 'Ver demo', url: 'https://prediletta.vercel.app' },
      { label: 'Repositorio', url: 'https://github.com/ExoZed117/Prediletta.git' },
    ],
  },
];

export const LINK_LABELS_EN = { 'Panel Web': 'Web dashboard', 'App Policial': 'Police app', Repositorio: 'Repository', 'Visitar Web': 'Visit website', 'Ver demo': 'Live demo' };
