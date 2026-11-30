# ¿Qué es un firewall perimetral?

Un **firewall perimetral** es el dispositivo que se coloca en la frontera entre la red de la empresa y el exterior (Internet). Todo el tráfico que entra o sale de la organización pasa obligatoriamente por él, de modo que puede **inspeccionarlo, permitirlo o bloquearlo** según una política de seguridad.

## Funciones principales

| Función | Qué hace |
|---|---|
| **Filtrado de paquetes** | Permite o bloquea tráfico según IP origen/destino, puerto y protocolo. |
| **Inspección con estado (stateful)** | Recuerda las conexiones abiertas y deja pasar automáticamente las respuestas. |
| **NAT** | Traduce las IP privadas de la LAN a la IP pública de la WAN. |
| **Port Forward** | Publica un servicio interno (por ejemplo un servidor web) hacia Internet. |
| **VPN** | Conecta sedes y teletrabajadores de forma cifrada (IPsec, OpenVPN, WireGuard). |
| **Registro (logs)** | Deja constancia de lo que se bloquea para auditoría. |

## pfSense y OPNsense

Ambos son distribuciones **gratuitas y de código abierto** basadas en **FreeBSD** y en su filtro de paquetes `pf`. Se instalan en un PC con dos o más tarjetas de red, en un appliance dedicado o en una máquina virtual (VirtualBox, Proxmox, VMware) y se administran desde un **panel web**.

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; align-items: center; margin: 1.5rem 0;">
  <div>
    <img :src="withBase('/logo.png')" alt="Escudo que representa un firewall" style="width: 100%; border-radius: 8px;" />
  </div>
  <div>

**Política de seguridad perimetral.** La regla de oro de cualquier firewall es el principio de **denegar por defecto** (*default deny*): todo el tráfico entrante desde Internet está bloqueado salvo lo que se permita de forma explícita. En pfSense esto viene ya configurado de fábrica en la interfaz **WAN**, mientras que en la **LAN** existe una regla que permite salir a cualquier destino. A partir de ahí, el administrador **abre únicamente los puertos necesarios** (por ejemplo `443/TCP` hacia el servidor web) y restringe la salida de la LAN para reducir la superficie de ataque.

  </div>
</div>

::: tip CONSEJO
Antes de tocar ninguna regla, **descarga una copia de seguridad** de la configuración desde *Diagnostics → Backup & Restore*. Si te bloqueas el acceso, podrás restaurarla desde la consola.
:::

::: info ¿Hardware o software?
Para un laboratorio basta una máquina virtual con **2 vCPU, 2 GB de RAM, 16 GB de disco y 2–3 adaptadores de red**. En producción se recomienda hardware con tarjetas Intel y soporte AES-NI para acelerar las VPN.
:::

<script setup>
import { withBase } from 'vitepress'
</script>
