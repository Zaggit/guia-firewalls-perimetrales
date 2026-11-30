import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'es-ES',
  title: 'Firewalls Perimetrales',
  description: 'Guía de configuración de firewalls perimetrales: despliegue y reglas de filtrado en pfSense / OPNsense',

  // Nombre del repositorio en GitHub (necesario para GitHub Pages)
  base: '/guia-firewalls-perimetrales/',

  head: [['link', { rel: 'icon', href: '/guia-firewalls-perimetrales/logo.png' }]],

  themeConfig: {
    logo: '/logo.png',

    // Menú superior
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Fundamentos', link: '/fundamentos/introduccion' },
      { text: 'Despliegue', link: '/despliegue/instalacion-pfsense' },
      { text: 'Reglas', link: '/despliegue/reglas-filtrado' }
    ],

    // Barra lateral organizada en 2 bloques
    sidebar: [
      {
        text: '📘 Fundamentos',
        collapsed: false,
        items: [
          { text: '¿Qué es un firewall perimetral?', link: '/fundamentos/introduccion' },
          { text: 'Arquitectura WAN / LAN / DMZ', link: '/fundamentos/arquitectura' }
        ]
      },
      {
        text: '🛠️ Despliegue y Reglas',
        collapsed: false,
        items: [
          { text: 'Instalación de pfSense', link: '/despliegue/instalacion-pfsense' },
          { text: 'Reglas de filtrado', link: '/despliegue/reglas-filtrado' },
          { text: 'NAT y Port Forward', link: '/despliegue/nat-port-forward' },
          { text: 'pfSense vs OPNsense', link: '/despliegue/opnsense' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Zaggit/guia-firewalls-perimetrales' }
    ],

    outline: { level: [2, 3], label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    returnToTopLabel: 'Volver arriba',
    sidebarMenuLabel: 'Menú',
    darkModeSwitchLabel: 'Tema',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
          modal: {
            noResultsText: 'Sin resultados para',
            resetButtonTitle: 'Borrar búsqueda',
            footer: { selectText: 'seleccionar', navigateText: 'navegar', closeText: 'cerrar' }
          }
        }
      }
    },

    footer: {
      message: 'Guía de Configuración de Firewalls Perimetrales · pfSense / OPNsense',
      copyright: '© 2026 Miguel Ángel González Montero'
    }
  }
})
