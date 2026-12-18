# Instalar Agro en Codex o Claude

Comparte este archivo con tu asistente y pídele: **«Instala Agro siguiendo estas instrucciones»**.

[English](INSTALL-AGRO.md)

## Objetivo para el asistente

Instala el plugin oficial de Agro en el cliente que está usando la persona y comprueba su disponibilidad. Usa exclusivamente la distribución pública:

https://github.com/AlterGardDev/altergard-agro

La persona no necesita acceso al repositorio privado de Studio ni al código fuente de sus herramientas. La instalación del plugin, la autorización de AlterGard y la conexión con un proyecto son pasos distintos; informa qué pasos completaste realmente.

## 1. Identifica el cliente

- Si trabajas en **Codex**, sigue el apartado de Codex.
- Si trabajas en **Claude Code**, sigue el apartado de Claude Code.
- Si trabajas en **Claude app o claude.ai**, sigue el apartado de conector remoto.
- Si no puedes ejecutar comandos en el equipo de la persona, proporciona el comando correspondiente y guía su ejecución. No declares que instalaste algo que no ejecutaste.

Conserva la configuración existente. Si Agro ya está instalado y funciona, verifica su origen y versión antes de reinstalarlo. Si ya existe un marketplace llamado `altergard` asociado a otra fuente, explica el conflicto y conserva esa instalación hasta que la persona decida cómo sustituirla.

## 2A. Codex

Con Codex CLI disponible, ejecuta:

```sh
codex plugin marketplace add AlterGardDev/altergard-agro
codex plugin add altergard-agro@altergard
```

Comprueba la instalación:

```sh
codex plugin list --json
```

Verifica que aparece `altergard-agro@altergard`, instalado y habilitado. Después indica a la persona que abra una conversación nueva para cargar las herramientas y la skill.

El paquete conserva el Companion local de Codex para compatibilidad con versiones anteriores. El conector actual de Studio no lo inicia ni lo necesita: la conversación ocurre en tu agente externo. Los hooks del paquete se revisan y autorizan mediante el flujo normal de Codex; el Companion requiere Node.js 20 o superior y Codex disponible en PATH.

### Prevención y recuperación de OAuth en Codex

Antes de autorizar Agro por primera vez o renovar una conexión, ejecuta
`codex --version` y comprueba qué ejecutable está usando el cliente:
`Get-Command codex -All` en PowerShell, o `command -v codex` en macOS/Linux.
Si hay instalaciones antiguas o varias rutas, identifica la que realmente inicia
el cliente y actualízala mediante su procedimiento oficial antes de autorizar.
No se establece una versión mínima sin una prueba de compatibilidad.

Una autorización creada con una CLI antigua puede requerir renovación incluso
después de actualizar la CLI o reinstalar el plugin. Abrir otra conversación
no renueva OAuth por sí solo. Si la conexión no inicia, las herramientas faltan
o aparece `No authorization support detected`, no concluyas únicamente por ese
mensaje que Agro no admite OAuth.

1. Verifica por separado la versión/ruta de la CLI, el plugin habilitado y el
   endpoint configurado; conserva el perfil y no dupliques instalaciones.
2. Con la CLI actualizada, utiliza la autenticación normal del cliente o
   `codex mcp login altergard-agro`. La persona completa la autorización en el
   navegador. No repitas indefinidamente un intento fallido.
3. Si sigue reutilizando una autorización anterior incompatible, explica que se
   desconectará solo Agro en ese perfil y solicita confirmación antes de ejecutar:

   ```sh
   codex mcp logout altergard-agro
   codex mcp login altergard-agro
   ```

   No cierres la sesión general de Codex ni borres credenciales o configuraciones
   manualmente. No renueves una conexión que ya funciona como paso preventivo.
4. Inicia una conexión/conversación nueva y comprueba que la inicialización y
   el listado de herramientas terminan sin errores. Después lista las sesiones,
   selecciona explícitamente el proyecto correcto y realiza una lectura.
5. Registra la versión y ruta de la CLI, la renovación realizada, los errores y
   las comprobaciones efectivas, sin tokens, enlaces OAuth ni datos privados.

El estado «Connected» y el número de herramientas del panel de Studio no prueban
que este chat tenga herramientas disponibles ni una autorización válida. El
número puede variar por versión y contexto: no uses 59, 143 ni otra cantidad
fija como criterio de aceptación. Si todavía faltan herramientas, informa qué
capa falló; no cambies proyectos, permisos o el servidor como atajo.

## 2B. Claude Code

Con una versión reciente de Claude Code, ejecuta:

```sh
claude plugin install altergard-agro --marketplace AlterGardDev/altergard-agro
```

Si esa versión no admite `--marketplace`, utiliza:

```sh
claude plugin marketplace add AlterGardDev/altergard-agro
claude plugin install altergard-agro@altergard
```

Comprueba la instalación:

```sh
claude plugin list --json
```

Después indica a la persona que abra una conversación nueva y escriba `/mcp` para conectar Agro y autorizar su cuenta de AlterGard. El plugin de Claude Code no utiliza el Companion de Codex.

## 2C. Claude app o claude.ai

Estas interfaces utilizan un conector remoto en lugar del plugin de Claude Code:

1. Abrir **Customize → Connectors**.
2. Elegir **Add custom connector**.
3. Introducir la siguiente URL completa y conectar:

```text
https://uoirqglqfozzmvocmyjk.supabase.co/functions/v1/agro-mcp
```

4. Completar la autorización de AlterGard en el navegador.

La disponibilidad de conectores puede depender de las políticas de la organización y de la configuración del cliente.

## 3. Autoriza AlterGard

Cuando el cliente solicite conectar o autenticar Agro, la persona debe iniciar sesión con **su propia cuenta de AlterGard** y aprobar la conexión en el navegador. En Codex, utiliza la opción de autenticación de Agro que muestre el cliente; en Claude Code, utiliza `/mcp`.

No solicites contraseñas, códigos MFA, tokens ni API keys en el chat. Para este flujo no se requieren credenciales de GitHub, acceso a Supabase ni claves de servicio. Instalar Agro no otorga permisos adicionales sobre los proyectos.

## 4. Conecta el proyecto

1. Abrir https://studio.altergard.com con la misma cuenta de AlterGard autorizada en Agro.
2. Abrir el producto y proyecto donde se desea trabajar.
3. En el panel de Agro, seleccionar **Use this tab**.
4. Mantener esa pestaña abierta mientras el asistente trabaja.

En una conversación donde las herramientas de Agro ya estén disponibles, utiliza primero la herramienta publicada para listar sesiones activas. Selecciona explícitamente la sesión correspondiente antes de utilizar herramientas del producto. Si hay varias opciones ambiguas, solicita que la persona elija el proyecto.

Si no hay sesiones, pide abrir el proyecto y mantener la pestaña abierta. Si faltan las herramientas de Agro, comprueba que el plugin esté habilitado, la conexión autorizada y la conversación se haya iniciado después de instalarlo.

## 5. Verificación final

Realiza primero una comprobación de lectura:

> Identifica mi proyecto abierto en AlterGard Studio, conéctate a esa sesión y resume qué puedes hacer. No modifiques nada todavía.

Distingue el resultado:

- **Plugin instalado:** aparece en el cliente y está habilitado.
- **Cuenta conectada:** la autorización de AlterGard terminó correctamente.
- **Proyecto conectado:** Agro encontró y seleccionó la sesión correcta.
- **Lectura verificada:** una herramienta de Agro devolvió información del proyecto.

Para modificar contenido, utiliza únicamente las herramientas publicadas por Agro. En el conector de Studio, los cambios compatibles se validan y aplican automáticamente, sin una confirmación adicional dentro de Agro. Se mantienen los permisos de la cuenta y del proyecto y las validaciones del producto. Las instrucciones se dan en tu agente externo; el panel de Studio muestra la conexión. Instalar el plugin no concede permisos para publicar proyectos, modificar membresías ni cambiar facturación.

Al terminar, informa qué cliente utilizaste, la versión instalada, los pasos verificados y cualquier acción pendiente de la persona.

## Referencia y soporte

- Guía pública y actualizaciones: https://github.com/AlterGardDev/altergard-agro
- Conexiones de la cuenta: https://studio.altergard.com/integrations

La cuenta debe tener acceso al proyecto y a la herramienta correspondiente. Agro opera sobre las capacidades publicadas para esa sesión; una instalación correcta no garantiza que todas las funciones de todos los productos estén disponibles.
