import { useState } from 'react';
import { LanguageContext } from './useLanguage';

const translations = {
  es: {
    navbar: {
      brand: "EBVAM ZAMBRANA",
      home: "Inicio",
      projects: "Proyectos",
      skills: "Habilidades",
      about: "Perfil"
    },
    home: {
      badge: "Disponible para trabajar",
      role: "Estudiante de Software | Desarrollador Frontend & Backend",
      description: "Transformo ideas en código funcional. Aunque mi enfoque principal es el Frontend, tengo la capacidad de trabajar en el Backend para crear soluciones completas y escalables.",
      btnPortfolio: "Ver Portafolio",
      btnAbout: "Sobre Mí",
      btnTalk: "Hablemos",
      workTitle: "Del código a lo real.",
      allProjects: "Todos los proyectos",
      profileTitle: "Más allá de la pantalla.",
      lead: "Desarrollador frontend junior y estudiante de Ingeniería de Sistemas. Construyo interfaces responsivas y paneles administrativos, y estoy creciendo hacia full stack.",
      contactTitle: "Hablemos",
      contactText: "Disponible para trabajar. Cuéntame qué necesitas construir.",
      whatsapp: "Escribir por WhatsApp",
      code: "Ver código",
      allSkills: "Ver habilidades",
      cvLink: "Descargar CV",
    },
    about: {
      title: "Sobre Mí",
      bio: "Soy Ebvam Brandon, un desarrollador apasionado con un perfil multidisciplinario. Mi formación no solo abarca la ingeniería de software, sino que se complementa con experiencia en liderazgo militar y administración. Combino la disciplina táctica con la lógica de programación para resolver problemas complejos.",
      areasTitle: "Mis Áreas de Dominio",
      services: {
        frontend: {
          title: "Desarrollo Frontend",
          desc: "Creación de interfaces modernas, animaciones fluidas y experiencias de usuario atractivas usando React y CSS avanzado."
        },
        backend: {
          title: "Desarrollo Backend",
          desc: "Lógica de servidor, gestión de bases de datos y creación de APIs para que las aplicaciones funcionen correctamente."
        },
        mobile: {
          title: "Desarrollo Móvil",
          desc: "Construcción de aplicaciones para Android nativas o híbridas, llevando soluciones tecnológicas a la palma de la mano."
        }
      },
      timelineTitle: "Formación & Experiencia",
      timeline: {
        freelance: {
          date: "2023 – Actualidad",
          title: "Desarrollador de Software freelance e independiente",
          place: "Cochabamba, Bolivia",
          desc: "Sitios web, catálogos interactivos y landing pages para clientes; aplicaciones web y paneles administrativos; integración de APIs y servicios web."
        },
        uni: {
          date: "2023 – Actualidad",
          title: "Licenciatura en Ingeniería de Sistemas Informáticos",
          place: "UNIVALLE, en curso",
          desc: "Formación en desarrollo de software, arquitectura de sistemas y gestión de proyectos tecnológicos."
        },
        tech: {
          date: "2021 – 2022",
          title: "Técnico de Hardware y Asesor de Ventas",
          place: "ING DATA COMP & PS Gamers, Cochabamba",
          desc: "Diagnóstico, reparación, ensamblaje y mantenimiento de computadoras; soporte y asesoramiento a clientes sobre equipos y componentes."
        },
        gacip: {
          date: "2019 – 2021",
          title: "Socorrista y Voluntario",
          place: "GACIP, Policía Boliviana",
          desc: "Servicio a la comunidad con instrucción en primeros auxilios y respuesta en equipo ante emergencias."
        },
        admin: {
          date: "2019 – 2020",
          title: "Administración de Empresas",
          place: "UMSS, cuatro semestres cursados",
          desc: "Bases en gestión de recursos, economía y organización empresarial."
        },
        military: {
          date: "2017 – 2018",
          title: "Comandante de Compañía y Paramédico de Combate Táctico",
          place: "Servicio Premilitar, RI 18 Victoria CITE",
          desc: "Liderazgo y coordinación bajo presión, disciplina y paramedicina táctica."
        },
        school: {
          date: "Secundaria",
          title: "Bachiller en Humanidades",
          place: "Colegio Evangélico Emanuel",
          desc: "Formación académica base."
        }
      },
      downloadCV: "Descargar Hoja de Vida",
      cvOther: "CV in English",
      languagesTitle: "Idiomas",
      languages: [["Español", "Nativo"], ["Inglés", "B1, intermedio"]],
      photoAlt: "Retrato de Ebvam Zambrana"
    },
    // --- NUEVA SECCIÓN: PROYECTOS ---
    projects: {
      title: "Mi Trayectoria & Proyectos",
      subtitle: "Una colección de soluciones desarrolladas para problemas reales.",
      list: {
        shield: {
          title: "Escudo Ciudadano (Suite Integral)",
          type: "Desarrollo Móvil & Web Full Stack",
          desc: "Seguridad ciudadana y emergencias. Proyecto individual: panel web en React con mapas de calor y gráficos, API en Node.js con autenticación JWT y acceso por roles, y app policial, las tres sincronizadas.",
          points: ["Panel administrativo en React con seguimiento de incidentes, mapas de calor y gráficos.", "API en Node.js y Express: autenticación JWT, acceso por roles y notificaciones push.", "Tres aplicaciones sincronizadas: panel web, app policial y API."]
        },
        wiltech: {
          title: "Wiltech Bolivia",
          type: "E-commerce & Gestión",
          desc: "Plataforma de ventas y administración para servicio técnico. Sistema robusto actualmente en fase de progreso."
        },
        panic: {
          title: "Botón de Emergencia",
          type: "Prototipo IoT / Seguridad",
          desc: "Sistema de alerta rápida para apoyo policial. Implementación de lógica de servidor y respuesta inmediata."
        },
        nursing: {
          title: "Colegio de Enfermeras (Univalle)",
          type: "Sistema de Gestión Clínica",
          desc: "Proyecto académico en equipo: panel web para historiales médicos con módulos de establecimientos, personal, medicamentos y prescripciones, reportes en PDF y manual técnico.",
          points: ["Panel web de historiales médicos con módulos de establecimientos, personal, medicamentos y prescripciones.", "Reportes descargables en PDF y manual técnico."]
        },
        loop: {
          title: "LoopShare",
          type: "Red Social Académica",
          desc: "Red social diseñada exclusivamente para estudiantes para compartir conocimientos en un entorno colaborativo."
        },
        kaypikani: {
          title: "Kaypikani",
          type: "Plataforma Logística",
          desc: "'Forjando el Futuro Logístico de Bolivia'. Interfaz moderna para servicios de logística y transporte."
        },
        osdav: {
          title: "Osdav Corporativo",
          type: "Landing Page",
          desc: "Sitio web corporativo de presentación para la empresa Osdav."
        },
        prediletta: {
          title: "Cafetería Prediletta 1825",
          type: "Web Gastronómica",
          desc: "Sitio web para cafetería local, enfocada en la experiencia visual del menú."
        }
      }
    },
    skills: {
      title: "Stack Tecnológico",
      subtitle: "Lenguajes, Frameworks y Herramientas que utilizo en mi día a día.",
      categories: {
        languages: "Lenguajes de Programación",
        frameworks: "Frameworks & Entornos",
        databases: "Gestión de Datos",
        tools: "Herramientas & Gestión"
      }
    },
    motion: {
      title: "Tu sistema tiene las animaciones desactivadas.",
      body: "Por eso la página se ve quieta. Si quieres, puedes activarlas solo aquí.",
      enable: "Activar animaciones",
      keep: "Dejarla quieta",
      on: "Reducir animaciones",
      off: "Activar animaciones"
    },
    footer: {
      rights: "Todos los derechos reservados.",
      madeWith: "Hecho con React & Vite."
    }
  },
  en: {
    navbar: {
      brand: "EBVAM ZAMBRANA",
      home: "Home",
      projects: "Projects",
      skills: "Skills",
      about: "Profile"
    },
    home: {
      badge: "Available for work",
      role: "Software Student | Frontend & Backend Developer",
      description: "I transform ideas into functional code. While my main focus is Frontend, I am capable of working on the Backend to build complete and scalable solutions.",
      btnPortfolio: "View Portfolio",
      btnAbout: "About Me",
      btnTalk: "Let’s talk",
      workTitle: "From code to real life.",
      allProjects: "All projects",
      profileTitle: "Beyond the screen.",
      lead: "Junior frontend developer and Systems Engineering student. I build responsive interfaces and admin dashboards, and I am growing into full stack work.",
      contactTitle: "Let’s talk",
      contactText: "Available for work. Tell me what you need to build.",
      whatsapp: "Message me on WhatsApp",
      code: "View code",
      allSkills: "See skills",
      cvLink: "Download CV",
    },
    about: {
      title: "About Me",
      bio: "I am Ebvam Brandon, a passionate developer with a multidisciplinary profile. My background not only covers software engineering but is complemented by experience in military leadership and administration. I combine tactical discipline with programming logic to solve complex problems.",
      areasTitle: "My Areas of Expertise",
      services: {
        frontend: {
          title: "Frontend Development",
          desc: "Creation of modern interfaces, fluid animations, and attractive user experiences using React and advanced CSS."
        },
        backend: {
          title: "Backend Development",
          desc: "Server logic, database management, and API creation to ensure applications function correctly."
        },
        mobile: {
          title: "Mobile Development",
          desc: "Construction of native or hybrid Android applications, bringing technological solutions to the palm of your hand."
        }
      },
      timelineTitle: "Education & Experience",
      timeline: {
        freelance: {
          date: "2023 – Present",
          title: "Freelance & Independent Software Developer",
          place: "Cochabamba, Bolivia",
          desc: "Websites, interactive catalogs and landing pages for clients; web applications and admin dashboards; API and web service integration."
        },
        uni: {
          date: "2023 – Present",
          title: "Bachelor’s Degree in Computer Systems Engineering",
          place: "UNIVALLE, in progress",
          desc: "Training in software development, systems architecture and technology project management."
        },
        tech: {
          date: "2021 – 2022",
          title: "Hardware Technician & Sales Advisor",
          place: "ING DATA COMP & PS Gamers, Cochabamba",
          desc: "Diagnosed, repaired, assembled and maintained computers; supported and advised customers on equipment and components."
        },
        gacip: {
          date: "2019 – 2021",
          title: "Emergency Responder & Volunteer",
          place: "GACIP, Bolivian Police",
          desc: "Community service with first aid training and team emergency response."
        },
        admin: {
          date: "2019 – 2020",
          title: "Business Administration",
          place: "UMSS, four semesters completed",
          desc: "Foundations in resource management, economics and business organization."
        },
        military: {
          date: "2017 – 2018",
          title: "Company Commander & Tactical Combat Medic",
          place: "Pre-military Service, RI 18 Victoria CITE",
          desc: "Leadership and coordination under pressure, discipline and tactical paramedicine."
        },
        school: {
          date: "High School",
          title: "Humanities Bachelor",
          place: "Emanuel Evangelical School",
          desc: "Basic academic training."
        }
      },
      downloadCV: "Download Resume",
      cvOther: "CV en español",
      languagesTitle: "Languages",
      languages: [["Spanish", "Native"], ["English", "B1, intermediate"]],
      photoAlt: "Portrait of Ebvam Zambrana"
    },
    // --- NEW SECTION: PROJECTS (ENGLISH) ---
    projects: {
      title: "My Career & Projects",
      subtitle: "A collection of solutions developed for real-world problems.",
      list: {
        shield: {
          title: "Citizen Shield (Integral Suite)",
          type: "Mobile & Web Full Stack Dev",
          desc: "Public safety and emergency management. Solo project: a React dashboard with heat maps and charts, a Node.js API with JWT authentication and role-based access, and a police app, all three synchronized.",
          points: ["React admin dashboard with incident tracking, heat maps and charts.", "Node.js and Express API: JWT authentication, role-based access and push notifications.", "Three synchronized apps: web dashboard, police app and API."]
        },
        wiltech: {
          title: "Wiltech Bolivia",
          type: "E-commerce & Management",
          desc: "Sales and administration platform for technical service. Robust system currently in progress."
        },
        panic: {
          title: "Panic Button",
          type: "IoT Prototype / Security",
          desc: "Rapid alert system for police support. Implementation of server logic and immediate response."
        },
        nursing: {
          title: "Nursing College (Univalle)",
          type: "Clinical Management System",
          desc: "Academic team project: a web dashboard for medical records with modules for health facilities, staff, medicines and prescriptions, PDF reports and a technical manual.",
          points: ["Medical records dashboard with modules for health facilities, staff, medicines and prescriptions.", "Downloadable PDF reports and a technical manual."]
        },
        loop: {
          title: "LoopShare",
          type: "Academic Social Network",
          desc: "Social network designed exclusively for students to share knowledge in a collaborative environment."
        },
        kaypikani: {
          title: "Kaypikani",
          type: "Logistics Platform",
          desc: "'Forging the Logistic Future of Bolivia'. Modern interface for logistics and transport services."
        },
        osdav: {
          title: "Osdav Corporate",
          type: "Landing Page",
          desc: "Corporate presentation website for the Osdav company."
        },
        prediletta: {
          title: "Prediletta 1825 Cafe",
          type: "Gastronomic Web",
          desc: "Local cafeteria website, focused on the visual experience of the menu."
        }
      }
    },
    skills: {
      title: "Tech Stack",
      subtitle: "Languages, Frameworks, and Tools I use on a daily basis.",
      categories: {
        languages: "Programming Languages",
        frameworks: "Frameworks & Environments",
        databases: "Data Management",
        tools: "Tools & Management"
      }
    },
    motion: {
      title: "Your system has animations turned off.",
      body: "That is why the page looks still. You can turn them on just for this site.",
      enable: "Turn on animations",
      keep: "Keep it still",
      on: "Reduce animations",
      off: "Turn on animations"
    },
    footer: {
      rights: "All rights reserved.",
      madeWith: "Made with React & Vite."
    }
  }
};



export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('es');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
