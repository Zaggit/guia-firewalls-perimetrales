# Reglas de filtrado

Las reglas se crean en **Firewall → Rules**, en una pestaña por interfaz. Cada regla se aplica al tráfico que **entra** en el firewall por esa interfaz.

## Cómo se evalúan las reglas

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; align-items: center; margin: 1.5rem 0;">
  <div>
    <img :src="withBase('/capturas/flujo.png')" alt="Diagrama de flujo de la evaluación de reglas en pfSense" style="width: 100%; border-radius: 8px; border: 1px solid var(--vp-c-divider);" />
  </div>
  <div>

**Primera coincidencia gana (*first match wins*).** Cuando llega un paquete, pfSense primero comprueba si pertenece a una conexión ya abierta en la **tabla de estados**; si es así, lo deja pasar sin mirar las reglas. Si es una conexión nueva, recorre la lista de reglas de esa interfaz **de arriba a abajo** y aplica la acción de la **primera** que coincida (*Pass*, *Block* o *Reject*), sin seguir leyendo. Si ninguna coincide, se aplica el **bloqueo por defecto**. Por eso las reglas más específicas (por ejemplo, bloquear una IP concreta) deben ir **encima** de las más generales.

  </div>
</div>

## Acciones disponibles

| Acción | Comportamiento | Cuándo usarla |
|---|---|---|
| **Pass** | Permite el paquete y crea un estado. | Tráfico autorizado. |
| **Block** | Descarta en silencio. | Tráfico desde Internet (no da pistas al atacante). |
| **Reject** | Descarta y avisa al origen (TCP RST / ICMP). | Redes internas, para que las aplicaciones fallen rápido. |

## Alias: agrupar IPs y puertos

En **Firewall → Aliases** se crean grupos reutilizables que hacen las reglas más legibles:

| Alias | Tipo | Contenido |
|---|---|---|
| `SRV_WEB` | Host | `172.16.20.10` |
| `PUERTOS_WEB` | Port | `80`, `443` |
| `PUERTOS_SALIDA` | Port | `53`, `80`, `123`, `443` |
| `RFC1918` | Network | `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` |

## Reglas de la interfaz LAN

| # | Acción | Proto | Origen | Destino | Puerto | Descripción |
|---|---|---|---|---|---|---|
| 1 | Pass | TCP | LAN net | This Firewall | 443 | Acceso al panel web (*anti-lockout*) |
| 2 | Pass | TCP | LAN net | DMZ net | 22 | Administración SSH de la DMZ |
| 3 | Pass | TCP/UDP | LAN net | any | `PUERTOS_SALIDA` | Navegación, DNS y NTP |
| 4 | Block | any | LAN net | any | any | Bloquear el resto (con *log*) |

## Reglas de la interfaz DMZ

| # | Acción | Proto | Origen | Destino | Puerto | Descripción |
|---|---|---|---|---|---|---|
| 1 | Block | any | DMZ net | LAN net | any | La DMZ **nunca** accede a la LAN |
| 2 | Block | any | DMZ net | This Firewall | any | No administrar el firewall desde la DMZ |
| 3 | Pass | TCP/UDP | DMZ net | any | 53, 80, 443 | Actualizaciones y DNS |

::: warning ORDEN DE LAS REGLAS
Si en la DMZ pusieras la regla **Pass a any** por encima de **Block a LAN net**, la DMZ podría llegar a la LAN, porque la primera regla que coincide es la que se aplica. Arrastra siempre los bloqueos específicos arriba.
:::

## Comprobación desde un cliente

Desde un equipo de la **LAN** (Linux):

```bash
# Debe funcionar: salida web permitida
curl -I https://www.debian.org

# Debe funcionar: SSH hacia la DMZ
ssh admin@172.16.20.10

# Debe FALLAR: puerto no permitido en PUERTOS_SALIDA
nc -zv -w 3 portquiz.net 8080
```

Desde un servidor de la **DMZ**, el intento de llegar a la LAN debe quedar bloqueado:

```bash
ping -c 3 192.168.10.50      # sin respuesta
nmap -Pn -p 22,445 192.168.10.50   # puertos "filtered"
```

::: info DÓNDE VER LO BLOQUEADO
En **Status → System Logs → Firewall** aparecen los paquetes bloqueados de las reglas que tengan activada la opción *Log packets*. El icono ❌ rojo indica bloqueo y la ✅ verde, paso.
:::

<script setup>
import { withBase } from 'vitepress'
</script>
