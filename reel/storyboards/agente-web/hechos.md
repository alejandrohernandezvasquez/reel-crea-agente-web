# Hechos del reel

Fuente: repo `crea-agente-web`, rama main, commit cc7b474, leído el 2026-12-19. Lo que no está aquí no se dice en voz ni en pantalla.

| N.º | Se puede afirmar | Frase del repo | Fuente |
|---|---|---|---|
| 1 | Pone un chat con IA en un sitio web que contesta a los visitantes con la información del negocio | Pone en tu sitio web un globo de chat con IA que contesta a tus visitantes con la información de tu negocio, de usted y sin inventar datos. | README.md:14 |
| 2 | Claude Code lo instala en fases guiadas y publica solo con un sí | Claude Code lo instala por ti en fases guiadas: […] lo prueba y lo publica en Cloudflare cuando tú digas "sí". | README.md:15 |
| 3 | Son 8 fases. Taller, ruta, cuentas, entrevista, copiar y conectar, llave y prueba, guardar, publicar | Tabla de fases 0 a 7 | README.md:110-119 |
| 4 | Se arranca pegando PROMPT-INICIO.txt en Claude Code | Abre `PROMPT-INICIO.txt`, cópialo completo, pégalo y envíalo. | README.md:106 |
| 5 | Con la skill instalada se pide con una frase | escribe: "ponle un agente de chat a mi sitio" | README.md:138 |
| 6 | Sirve con sitio propio o sin sitio | Claude te construye una página sencilla con los datos de tu negocio y le pone el chat | README.md:26-27 |
| 7 | En otra plataforma se pega una línea de código, si el plan lo permite | El asistente vive aparte y pegas una línea de código | README.md:28-29 |
| 8 | No hace falta saber programar | No necesitas saber programar | README.md:152 |
| 9 | Máximo 10 mensajes por minuto por conexión | Una misma conexión no puede mandar más de 10 mensajes por minuto | README.md:211 |
| 10 | Filtro anti-bots | Cada mensaje pasa un filtro anti-bots de Cloudflare | README.md:213 |
| 11 | Topes diarios | Máximo de conversaciones y mensajes por día; al llegar, el agente da tu contacto en vez de seguir gastando | README.md:214 |
| 12 | Unos 3 dólares por cada 1,000 conversaciones con Haiku 5.5 | Alrededor de 0.3 centavos de dólar por conversación: unos 3 USD por cada 1,000 conversaciones | README.md:267 |
| 13 | Sonnet 5.5 cuesta unas 20 veces más | Unas 20 veces más; solo si necesitas respuestas más elaboradas | README.md:268 |
| 14 | Se elige Haiku 5.5, Sonnet 5.5 o Haiku 4.5. Solo modelos de Claude | Modelo de Anthropic: claude-haiku-5-5 (predeterminado), claude-sonnet-5-5 o claude-haiku-4-5. | wrangler.jsonc:44 |
| 15 | Usa la llave del propio desarrollador, que no se pide en el chat | La skill no la lee ni te la pide en el chat. | README.md:223 |
| 17 | Repo público con licencia MIT | MIT | README.md:309 |
| 18 | Dirección del repo. github.com/alejandrohernandezvasquez/crea-agente-web | Respuesta 200 el 2026-12-19 | git remote y curl |
| 19 | Si no tiene un dato, lo dice y ofrece el contacto humano | Si no sabes algo o la información no está aquí, dilo y ofrece el contacto humano. | contexto/negocio.md, regla 4 |
| 20 | La información sale de la entrevista. Servicios con precio, horario y contacto | Servicios o productos con precio […] Horario y formas de pago […] Contacto humano | references/entrevista.md, puntos 2 a 4 |

## No se afirma

- Que usarlo sea gratis. Necesita un plan de pago de Claude (README.md:39) y saldo desde 5 USD (README.md:148).
- Que acepte modelos de otras empresas.
- Que esté probado en WordPress, Wix o Shopify. Aún no se prueba en un caso real (README.md:294).
- Que conteste WhatsApp o Instagram, agende citas o cobre (README.md:31).
- Que funcione en Mac con prueba real (README.md:294).

El consultorio, la cafetería y el gimnasio son ficticios, sin nombre de negocio real, y en pantalla se indica que son ejemplos.
