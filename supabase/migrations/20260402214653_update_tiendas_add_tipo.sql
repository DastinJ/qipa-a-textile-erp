/*
  # Agregar columna tipo a tiendas

  1. Modificaciones
    - Agregar columna `tipo` (TEXT) - Tipo de tienda (tienda física o cliente externo)

  2. Actualización de datos
    - Establecer 'tienda' como valor predeterminado para registros existentes
*/

DO $$
BEGIN
  -- Agregar columna tipo si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'tiendas' AND column_name = 'tipo'
  ) THEN
    ALTER TABLE public.tiendas ADD COLUMN tipo TEXT DEFAULT 'tienda';
    ALTER TABLE public.tiendas ALTER COLUMN tipo SET NOT NULL;
  END IF;
END $$;