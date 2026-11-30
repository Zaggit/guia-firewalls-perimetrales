---
layout: home

hero:
  name: "Firewalls perimetrales"
  text: "De la ISO de pfSense a la primera regla que bloquea"
  tagline: "Una guía para montar el perímetro de una red pequeña: separar WAN, LAN y DMZ, escribir reglas que se entiendan y publicar un servidor sin abrir la red interna."
  actions:
    - theme: brand
      text: Empezar la guía
      link: /fundamentos/introduccion
    - theme: alt
      text: Ver las reglas de filtrado
      link: /despliegue/reglas-filtrado

features:
  - title: Arquitectura WAN, LAN y DMZ
    details: Tres zonas con distinto nivel de confianza y una matriz de qué puede hablar con qué.
    link: /fundamentos/arquitectura
    linkText: Ver la topología
  - title: Instalación de pfSense
    details: De la ISO a la asignación de interfaces desde la consola y el asistente web.
    link: /despliegue/instalacion-pfsense
    linkText: Instalar paso a paso
  - title: Reglas de filtrado
    details: Bloqueo por defecto, alias y por qué el orden de las reglas lo decide todo.
    link: /despliegue/reglas-filtrado
    linkText: Escribir las reglas
  - title: NAT y Port Forward
    details: Publicar el servidor web de la DMZ en el puerto 443 sin exponer la LAN.
    link: /despliegue/nat-port-forward
    linkText: Publicar un servicio
---
