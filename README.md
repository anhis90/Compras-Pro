# Compras Pro - PWA de Recordatorios

Esta es una aplicación web simple (PWA) para gestionar recordatorios de compras recurrentes, integrada con **Supabase** para Autenticación y Base de Datos.

## Tecnologías
- HTML/CSS/JS Vanilla
- Supabase (Auth + DB)
- PWA (Service Worker + Manifest)

## Configuración de Supabase

### 1. Base de Datos
Ejecuta el siguiente SQL en el Editor de SQL de tu proyecto en Supabase:

```sql
-- Crear tabla de recordatorios
create table reminders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  nombre text not null,
  fecha_compra date not null,
  duracion_dias int not null check (duracion_dias > 0),
  aviso_antes_dias int not null check (aviso_antes_dias >= 0),
  proxima_fecha date not null,
  activo boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Habilitar RLS
alter table reminders enable row level security;

-- Políticas de seguridad
create policy "Users can view their own reminders" on reminders
  for select using (auth.uid() = user_id);

create policy "Users can insert their own reminders" on reminders
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own reminders" on reminders
  for update using (auth.uid() = user_id);

create policy "Users can delete their own reminders" on reminders
  for delete using (auth.uid() = user_id);
```

### 2. Variables de Entorno
Copia tu **URL** y **Anon Key** de Supabase en `config.js` para desarrollo local, o configúralas en tu plataforma de despliegue.

## Despliegue en Render
Para un sitio estático en Render:
1. Conecta este repo de GitHub.
2. Publish directory: `.` (o la raíz del proyecto).
3. (Opcional) Si quieres inyectar keys dinámicamente, puedes usar un script de build que genere un `env-config.js`.

## Características PWA
- Pantalla de inicio (A2HS).
- Soporte offline básico.
- Notificaciones de escritorio.
