# NAT y Port Forward

## NAT de salida (Outbound NAT)

Por defecto pfSense trabaja en modo **Automatic Outbound NAT**: todo lo que sale de la LAN y la DMZ hacia Internet se traduce a la IP de la WAN. No hay que configurar nada para que los equipos naveguen.

## Publicar el servidor web de la DMZ

En **Firewall → NAT → Port Forward → Add**:

| Campo | Valor |
|---|---|
| Interface | `WAN` |
| Protocol | `TCP` |
| Destination | `WAN address` |
| Destination port range | `HTTPS` (443) |
| Redirect target IP | `SRV_WEB` (`172.16.20.10`) |
| Redirect target port | `HTTPS` (443) |
| Filter rule association | *Add associated filter rule* |

Al guardar, pfSense crea **automáticamente** la regla *Pass* correspondiente en la pestaña **WAN**.

::: tip BUENA PRÁCTICA
Publica solo el puerto **443**. Si necesitas el 80, úsalo únicamente para redirigir a HTTPS desde el propio servidor web.
:::

## Comprobación

Desde un equipo externo:

```bash
curl -vk https://203.0.113.10
nmap -Pn -p 22,80,443,3389 203.0.113.10
# Resultado esperado: 443 open, el resto filtered
```

::: warning NUNCA EXPONGAS LA ADMINISTRACIÓN
No hagas Port Forward de SSH (22), RDP (3389) ni del panel web del firewall. Para administrar a distancia utiliza una **VPN** (WireGuard u OpenVPN).
:::
