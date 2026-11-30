# Instalación de pfSense

En esta sección se instala **pfSense CE** en una máquina virtual y se deja operativo con las tres zonas de la arquitectura.

## 1. Descarga de la imagen

Descarga la ISO de **pfSense CE** (instalador *Netgate Installer* o imagen *AMD64 ISO*) desde la web oficial de Netgate y comprueba su integridad:

```bash
# Linux / macOS
sha256sum netgate-installer-amd64.iso

# Windows (PowerShell)
Get-FileHash .\netgate-installer-amd64.iso -Algorithm SHA256
```

## 2. Instalación

1. Arranca la VM desde la ISO y acepta la licencia.
2. Elige **Install pfSense** y el sistema de ficheros **ZFS** (más robusto ante cortes de luz).
3. Selecciona el disco, confirma y espera a que termine. Reinicia y **expulsa la ISO**.

## 3. Asignación de interfaces desde la consola

Tras el primer arranque aparece el menú de consola. Se usa la opción `1) Assign Interfaces`:

```text
Should VLANs be set up now [y|n]? n
Enter the WAN interface name: em0
Enter the LAN interface name: em1
Enter the Optional 1 interface name: em2
Do you want to proceed [y|n]? y
```

Después, con la opción `2) Set interface(s) IP address`, se asigna la IP de la LAN:

```text
Enter the number of the interface you wish to configure: 2   (LAN)
Enter the new LAN IPv4 address: 192.168.10.1
Enter the new LAN IPv4 subnet bit count: 24
Do you want to enable the DHCP server on LAN? y
Enter the start address of the IPv4 client address range: 192.168.10.100
Enter the end address of the IPv4 client address range:   192.168.10.200
```

::: tip ACCESO AL PANEL WEB
Desde un equipo de la LAN abre `https://192.168.10.1`. Las credenciales por defecto son **admin / pfsense**. El asistente inicial te obligará a cambiarlas.
:::

## 4. Asistente de configuración (Setup Wizard)

| Paso | Valor recomendado |
|---|---|
| Hostname / Dominio | `fw-perimetral` / `empresa.local` |
| DNS | `1.1.1.1` y `9.9.9.9` |
| Zona horaria | `Europe/Madrid` |
| WAN | DHCP (laboratorio) o IP estática del ISP |
| *Block RFC1918 / bogon networks* | ✅ Activado en WAN |
| Contraseña de *admin* | Larga y única |

## 5. Activar la interfaz DMZ

En **Interfaces → OPT1**: marca *Enable*, cambia la descripción a `DMZ`, tipo **Static IPv4** y dirección `172.16.20.1/24`. Guarda y pulsa **Apply Changes**.

::: warning CUIDADO
Una interfaz nueva como la DMZ **no tiene ninguna regla**, por lo que todo su tráfico queda bloqueado. Es el comportamiento correcto: en la siguiente página se añaden solo las reglas necesarias.
:::

## 6. Comandos útiles desde la shell (opción 8)

```bash
pfctl -sr          # muestra las reglas cargadas
pfctl -ss | head   # tabla de estados (conexiones activas)
pfctl -d           # DESACTIVA el filtrado (solo emergencias)
pfctl -e           # vuelve a activarlo
clog -f /var/log/filter.log   # log del firewall en tiempo real
```
