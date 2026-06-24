# Jardín Sale Week

Plataforma web del evento comercial **Jardín Sale Week** — fin de semana largo de promociones en Jardín América, Misiones. Organizado por la Dirección de Turismo / Municipalidad de Jardín América.

## Funcionalidades

### Comerciantes (`portal.html`)
- Registro e inicio de sesión
- Carga de ofertas y promociones
- Seguimiento del estado de aprobación

### Administración (`admin.html`)
- Aprobar o rechazar ofertas
- Gestión de eventos del fin de semana
- Panel de prestadores

### Público (`ofertas.html`)
- Ofertas aprobadas en tiempo real
- Agenda de eventos del Sale Week
- Inscripción a circuitos turísticos (natural / cultural)

### Otros
- Landing de accesos por perfil (`index.html`)
- Reglamento e inscripción para comerciantes (`comerciantes.html`)
- Canal de informes de incumplimiento de promociones

## Tecnologías

- HTML5, CSS3, JavaScript
- Bootstrap 5
- Supabase (Auth + PostgreSQL)
- Google Analytics 4
- Netlify (deploy)

## Demo en vivo

**Sitio público de ofertas:** [enzomantay-del.github.io/jardin-sale-week/ofertas.html](https://enzomantay-del.github.io/jardin-sale-week/ofertas.html)

## Configuración

1. Copiá `js/supabase-config.example.js` → `js/supabase-config.js`
2. Completá URL y anon key de tu proyecto Supabase
3. Ejecutá el schema SQL: `supabase-schema.sql`
4. Ver guías: `setup-supabase.md`, `checklist-publicacion.md`

Servir localmente con cualquier servidor estático o Netlify CLI.

## Proyectos relacionados

- [Portal Municipal Jardín América](https://github.com/enzomantay-del/portal-municipal-jardin-america)
- [Turismo Jardín América](https://github.com/enzomantay-del/jardin-america-turismo)

## Autor

**Enzo Mantay** — [enzomantay-del.github.io](https://enzomantay-del.github.io)
