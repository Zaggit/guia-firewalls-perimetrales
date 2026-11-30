# pfSense vs OPNsense

OPNsense nació en 2015 como *fork* de pfSense. Comparten el mismo motor (`pf` sobre FreeBSD), por lo que los conceptos de esta guía (interfaces, reglas, alias, NAT) son **idénticos**; cambian sobre todo la interfaz y el ciclo de actualizaciones.

| Característica | pfSense CE | OPNsense |
|---|---|---|
| Empresa | Netgate | Deciso |
| Licencia | Apache 2.0 | BSD 2-Clause |
| Actualizaciones | Pocas versiones al año | Cada ~2 semanas, 2 versiones mayores/año |
| Interfaz web | Clásica | Moderna, con buscador de menús |
| IDS/IPS | Snort / Suricata (paquetes) | Suricata integrado |
| Reglas | *Firewall → Rules* | *Firewall → Rules* (+ reglas *Floating* y *Groups*) |
| 2FA en el panel | Paquete adicional | Integrado |

## Equivalencias rápidas de menús

| Tarea | pfSense | OPNsense |
|---|---|---|
| Reglas | Firewall → Rules → LAN | Firewall → Rules → LAN |
| Alias | Firewall → Aliases | Firewall → Aliases |
| Port Forward | Firewall → NAT → Port Forward | Firewall → NAT → Port Forward |
| Logs | Status → System Logs → Firewall | Firewall → Log Files → Live View |
| Backup | Diagnostics → Backup & Restore | System → Configuration → Backups |

## Actualizar desde consola (OPNsense)

```bash
opnsense-update -c   # comprobar actualizaciones
opnsense-update      # actualizar paquetes y núcleo
```

::: info ¿CUÁL ELEGIR?
Para un entorno educativo o una pyme ambos son válidos. **pfSense** tiene más documentación y tutoriales; **OPNsense** recibe parches de seguridad con más frecuencia.
:::
