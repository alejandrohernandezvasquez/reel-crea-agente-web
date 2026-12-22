# Seguridad / Security

[Español](#español) · [English](#english)

## Español

### Reportar una vulnerabilidad

Repórtala en privado por GitHub: **Security → Report a vulnerability** en este repositorio. No abras un issue público.

Ayuda mucho incluir el archivo o la ruta afectada, los pasos para reproducirla y qué gana quien la aproveche.

### Qué cubre

- El código de este repositorio: `instalar.mjs`, las herramientas y las escenas del reel.
- Secretos o datos personales versionados en este repositorio, también en el historial.

Motion Architect no viene incluido aquí. Sus fallas se reportan en [su repositorio](https://github.com/soyenriquerocha/motion-architect).

### Cómo se manejan los secretos

- Este proyecto no necesita llaves ni contraseñas. El `.gitignore` excluye los archivos donde suelen guardarse (`.env`, `.dev.vars`).
- `scripts/revisar-publicable.mjs` frena llaves, rutas de una máquina, correos personales y archivos privados. Corre como gancho pre-commit y en CI; gitleaks revisa todo el historial en CI.
- Si una llave llega a publicarse, primero se revoca y se cambia; después se limpia el historial.

## English

### Reporting a vulnerability

Please report it privately through GitHub: **Security → Report a vulnerability** on this repository. Do not open a public issue.

Useful details: the affected file or path, the steps to reproduce, and what an attacker gains.

### In scope

- The code in this repository: `instalar.mjs`, the tools and the reel scenes.
- Secrets or personal data committed to this repository, including its history.

Motion Architect is not included here. Please report its issues in [its own repository](https://github.com/soyenriquerocha/motion-architect).

### How secrets are handled

- This project needs no keys or passwords. `.gitignore` excludes the files where they are usually kept (`.env`, `.dev.vars`).
- `scripts/revisar-publicable.mjs` blocks keys, machine paths, personal email addresses and private files. It runs as a pre-commit hook and in CI; gitleaks scans the full history in CI.
- If a key is ever published, it is revoked and rotated first; the history is cleaned afterwards.
