# Arquitectura WAN / LAN / DMZ

Un diseño perimetral clásico divide la red en **zonas de confianza** conectadas a interfaces distintas del firewall. Así, si un servidor público es comprometido, el atacante no llega directamente a los equipos internos.

![Topología de un firewall perimetral con WAN, LAN y DMZ](/capturas/topologia.png)

## Zonas y direccionamiento

| Zona | Interfaz | Red | Nivel de confianza |
|---|---|---|---|
| **WAN** | `em0` | IP pública del ISP (DHCP o estática) | Ninguna |
| **LAN** | `em1` | `192.168.10.0/24` | Alta |
| **DMZ** | `em2` | `172.16.20.0/24` | Media |

## Matriz de flujos permitidos

| Origen ↓ / Destino → | Internet | LAN | DMZ |
|---|---|---|---|
| **Internet** | — | ❌ Bloqueado | ✅ Solo 80/443 (Port Forward) |
| **LAN** | ✅ Web, DNS, NTP | — | ✅ Administración (SSH) |
| **DMZ** | ✅ Solo actualizaciones | ❌ Bloqueado | — |

::: warning IMPORTANTE
La DMZ **nunca** debe poder iniciar conexiones hacia la LAN. Si un servidor web expuesto es atacado, esa regla es la que impide que el intruso salte a los ordenadores de la empresa.
:::

## Configuración de interfaces en VirtualBox

Para el laboratorio se crea una VM con tres adaptadores:

```text
Adaptador 1 → NAT / Adaptador puente   (WAN)
Adaptador 2 → Red interna "LAN"        (LAN)
Adaptador 3 → Red interna "DMZ"        (DMZ)
```

Desde la terminal de VirtualBox también puede hacerse por comandos:

```bash
VBoxManage modifyvm "pfSense" --nic1 nat
VBoxManage modifyvm "pfSense" --nic2 intnet --intnet2 "LAN"
VBoxManage modifyvm "pfSense" --nic3 intnet --intnet3 "DMZ"
```
