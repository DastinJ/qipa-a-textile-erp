/*
  # Agregar columnas faltantes a inventario_hilo

  1. Modificaciones
    - Agregar columna `codigo` (TEXT) - Código del hilo
    - Agregar columna `empresa_origen` (TEXT) - Empresa proveedora
    - Agregar columna `fecha_registro` (TIMESTAMPTZ) - Fecha de registro del lote
    - Agregar columna `precio_kg_bs` (NUMERIC) - Precio por kilogramo en bolivianos
    - Agregar columna `stock_actual_kg` (NUMERIC) - Stock actual en kilogramos

  2. Actualización de datos
    - Copiar peso_disponible_kg a stock_actual_kg para registros existentes
    - Establecer fecha_registro como created_at para registros existentes
*/

DO $$
BEGIN
  -- Agregar columna codigo si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'inventario_hilo' AND column_name = 'codigo'
  ) THEN
    ALTER TABLE public.inventario_hilo ADD COLUMN codigo TEXT DEFAULT '';
    UPDATE public.inventario_hilo SET codigo = 'SIN-COD' WHERE codigo = '';
    ALTER TABLE public.inventario_hilo ALTER COLUMN codigo SET NOT NULL;
  END IF;

  -- Agregar columna empresa_origen si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'inventario_hilo' AND column_name = 'empresa_origen'
  ) THEN
    ALTER TABLE public.inventario_hilo ADD COLUMN empresa_origen TEXT;
  END IF;

  -- Agregar columna fecha_registro si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'inventario_hilo' AND column_name = 'fecha_registro'
  ) THEN
    ALTER TABLE public.inventario_hilo ADD COLUMN fecha_registro TIMESTAMPTZ;
    UPDATE public.inventario_hilo SET fecha_registro = created_at WHERE fecha_registro IS NULL;
  END IF;

  -- Agregar columna precio_kg_bs si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'inventario_hilo' AND column_name = 'precio_kg_bs'
  ) THEN
    ALTER TABLE public.inventario_hilo ADD COLUMN precio_kg_bs NUMERIC(10,2);
  END IF;

  -- Agregar columna stock_actual_kg si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'inventario_hilo' AND column_name = 'stock_actual_kg'
  ) THEN
    ALTER TABLE public.inventario_hilo ADD COLUMN stock_actual_kg NUMERIC(10,3) DEFAULT 0;
    UPDATE public.inventario_hilo SET stock_actual_kg = peso_disponible_kg WHERE stock_actual_kg = 0;
    ALTER TABLE public.inventario_hilo ALTER COLUMN stock_actual_kg SET NOT NULL;
    ALTER TABLE public.inventario_hilo ADD CONSTRAINT check_stock_actual_kg CHECK (stock_actual_kg >= 0);
  END IF;
END $$;

-- Crear índice en codigo para búsquedas más rápidas
CREATE INDEX IF NOT EXISTS idx_inventario_hilo_codigo ON public.inventario_hilo(codigo);
CREATE INDEX IF NOT EXISTS idx_inventario_hilo_empresa_origen ON public.inventario_hilo(empresa_origen);
CREATE INDEX IF NOT EXISTS idx_inventario_hilo_stock_actual ON public.inventario_hilo(stock_actual_kg);