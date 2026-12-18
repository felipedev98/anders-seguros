-- Tabla de clientes de Anders Seguros.
-- El id es texto para mantener los ids del mock (cli-01, cli-02...) y que las pólizas de prueba sigan enlazadas.
create table public.clientes (
id text primary key default gen_random_uuid()::text,
rut text not null unique
check (rut ~ '^[0-9]{7,8}-[0-9Kk]$'),
nombres text not null
check (length(trim(nombres)) > 0),
apellidos text not null
check (length(trim(apellidos)) > 0),
telefono text not null
check (telefono ~ '^569[0-9]{8}$'),
email text
check (email is null or email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
created_at timestamptz not null default now(),
updated_at timestamptz not null default now()
);
-- Actualiza updated_at en cada modificación.
create function public.actualizar_updated_at()
returns trigger
language plpgsql
as $$
begin
new.updated_at = now();
return new;
end;
$$;
create trigger clientes_actualizar_updated_at
before update on public.clientes
for each row execute function public.actualizar_updated_at();
-- Seguridad a nivel de fila (RLS): solo usuarios con sesión iniciada.
alter table public.clientes enable row level security;
create policy "clientes_select_autenticados"
on public.clientes for select
to authenticated
using (true);
create policy "clientes_insert_autenticados"
on public.clientes for insert
to authenticated
with check (true);
create policy "clientes_update_autenticados"
on public.clientes for update
to authenticated
using (true)
with check (true);