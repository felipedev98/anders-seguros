-- Datos de prueba: los mismos clientes del mock, con sus ids (cli-1, cli-2...).
-- Ejecutar en Supabase, SQL Editor, despues de 001_clientes.sql.

insert into public.clientes (id, rut, nombres, apellidos, telefono, email, created_at, updated_at) values
  ('cli-01', '17482919-5', 'Camila Andrea', 'Rojas Donoso', '56981724432', 'camila.rojas@example.com', '2025-09-22T12:00:00Z', '2025-09-22T12:00:00Z'),
  ('cli-02', '15932102-9', 'Mateo Ignacio', 'Valenzuela Soto', '56985641569', 'mateo.valenzuela@example.com', '2025-10-01T12:00:00Z', '2025-10-01T12:00:00Z'),
  ('cli-03', '12345678-5', 'Gonzalo Esteban', 'Muñoz Pinto', '56989558706', 'gonzalo.munoz@example.com', '2025-10-10T12:00:00Z', '2025-10-10T12:00:00Z'),
  ('cli-04', '19332105-4', 'Javiera Paz', 'Toledo Ossa', '56993475843', null, '2025-10-19T12:00:00Z', '2025-10-19T12:00:00Z'),
  ('cli-05', '16892441-0', 'Rodrigo Alejandro', 'Herrera Fuentes', '56997392980', 'rodrigo.herrera@example.com', '2025-10-28T12:00:00Z', '2025-10-28T12:00:00Z'),
  ('cli-06', '18223109-6', 'Valentina Sofía', 'Jara Gómez', '56931310118', 'valentina.jara@example.com', '2025-11-06T12:00:00Z', '2025-11-06T12:00:00Z'),
  ('cli-07', '14281933-3', 'Andrés Felipe', 'Fuenzalida Pérez', '56935227255', 'andres.fuenzalida@example.com', '2025-11-15T12:00:00Z', '2025-11-15T12:00:00Z'),
  ('cli-08', '20103948-7', 'Isidora Belén', 'Valdés Castro', '56939144392', 'isidora.valdes@example.com', '2025-11-24T12:00:00Z', '2025-11-24T12:00:00Z'),
  ('cli-09', '15228193-5', 'Sebastián Tomás', 'Navarro Leyton', '56943061529', null, '2025-12-03T12:00:00Z', '2025-12-03T12:00:00Z'),
  ('cli-10', '17901233-2', 'Francisca Antonia', 'Sepúlveda Ríos', '56946978666', 'francisca.sepulveda@example.com', '2025-12-12T12:00:00Z', '2025-12-12T12:00:00Z'),
  ('cli-11', '19876540-6', 'Matías Benjamín', 'Contreras Vidal', '56950895803', 'matias.contreras@example.com', '2025-12-21T12:00:00Z', '2025-12-21T12:00:00Z'),
  ('cli-12', '16543210-K', 'Catalina Fernanda', 'Araya Morales', '56954812940', 'catalina.araya@example.com', '2025-12-30T12:00:00Z', '2025-12-30T12:00:00Z'),
  ('cli-13', '13456789-9', 'Joaquín Alonso', 'Espinoza Tapia', '56958730077', 'joaquin.espinoza@example.com', '2026-01-08T12:00:00Z', '2026-01-08T12:00:00Z'),
  ('cli-14', '18765432-7', 'Constanza Ignacia', 'Gutiérrez Bravo', '56962647214', null, '2026-01-17T12:00:00Z', '2026-01-17T12:00:00Z'),
  ('cli-15', '20456123-0', 'Cristóbal Andrés', 'Reyes Carrasco', '56966564351', 'cristobal.reyes@example.com', '2026-01-26T12:00:00Z', '2026-01-26T12:00:00Z'),
  ('cli-16', '21034567-1', 'Antonia Florencia', 'Figueroa Lagos', '56970481488', 'antonia.figueroa@example.com', '2026-02-04T12:00:00Z', '2026-02-04T12:00:00Z'),
  ('cli-17', '11234567-1', 'Diego Patricio', 'Sandoval Riquelme', '56974398625', 'diego.sandoval@example.com', '2026-02-13T12:00:00Z', '2026-02-13T12:00:00Z'),
  ('cli-18', '17345612-3', 'Fernanda Josefa', 'Cáceres Vera', '56978315762', 'fernanda.caceres@example.com', '2026-02-22T12:00:00Z', '2026-02-22T12:00:00Z'),
  ('cli-19', '19123456-1', 'Vicente Martín', 'Ñancupil Huenchul', '56982232899', null, '2026-03-03T12:00:00Z', '2026-03-03T12:00:00Z'),
  ('cli-20', '15678901-1', 'María José', 'Oyarzún Barría', '56986150036', 'maria.oyarzun@example.com', '2026-03-12T12:00:00Z', '2026-03-12T12:00:00Z'),
  ('cli-21', '16012345-1', 'Felipe Nicolás', 'Alarcón Cárdenas', '56990067173', 'felipe.alarcon@example.com', '2026-03-21T12:00:00Z', '2026-03-21T12:00:00Z'),
  ('cli-22', '18456789-K', 'Daniela Alejandra', 'Mansilla Uribe', '56993984310', 'daniela.mansilla@example.com', '2026-03-30T12:00:00Z', '2026-03-30T12:00:00Z'),
  ('cli-23', '20789012-K', 'Tomás Agustín', 'Saavedra Hidalgo', '56997901447', 'tomas.saavedra@example.com', '2026-04-08T12:00:00Z', '2026-04-08T12:00:00Z'),
  ('cli-24', '14567890-0', 'Paula Carolina', 'Vargas Ojeda', '56931818585', null, '2026-04-17T12:00:00Z', '2026-04-17T12:00:00Z'),
  ('cli-25', '9876543-3', 'Héctor Hernán', 'Gallardo Aguilar', '56935735722', 'hector.gallardo@example.com', '2026-04-26T12:00:00Z', '2026-04-26T12:00:00Z')
on conflict (id) do nothing;
