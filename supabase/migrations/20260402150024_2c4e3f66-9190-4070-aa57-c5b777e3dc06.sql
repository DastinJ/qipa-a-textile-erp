
ALTER TABLE inventario_hilo ADD COLUMN codigo text NOT NULL DEFAULT '';
ALTER TABLE encargos_padre ADD COLUMN fecha_inicio timestamptz NOT NULL DEFAULT now();
ALTER TABLE encargos_padre ADD COLUMN fecha_fin timestamptz;
ALTER TABLE tiendas ADD COLUMN tipo text NOT NULL DEFAULT 'cliente';
