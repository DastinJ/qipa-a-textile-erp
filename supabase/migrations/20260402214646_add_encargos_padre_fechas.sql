/*
  # Agregar columnas de fechas a encargos_padre

  1. Modificaciones
    - Agregar columna `fecha_inicio` (TIMESTAMPTZ) - Fecha de inicio del encargo
    - Agregar columna `fecha_fin` (TIMESTAMPTZ) - Fecha de finalización del encargo

  2. Actualización de datos
    - Establecer fecha_inicio como created_at para encargos existentes
*/

DO $$
BEGIN
  -- Agregar columna fecha_inicio si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'encargos_padre' AND column_name = 'fecha_inicio'
  ) THEN
    ALTER TABLE public.encargos_padre ADD COLUMN fecha_inicio TIMESTAMPTZ;
    UPDATE public.encargos_padre SET fecha_inicio = created_at WHERE fecha_inicio IS NULL;
    ALTER TABLE public.encargos_padre ALTER COLUMN fecha_inicio SET NOT NULL;
    ALTER TABLE public.encargos_padre ALTER COLUMN fecha_inicio SET DEFAULT now();
  END IF;

  -- Agregar columna fecha_fin si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'encargos_padre' AND column_name = 'fecha_fin'
  ) THEN
    ALTER TABLE public.encargos_padre ADD COLUMN fecha_fin TIMESTAMPTZ;
  END IF;
END $$;

-- Crear índices para mejorar rendimiento de consultas
CREATE INDEX IF NOT EXISTS idx_encargos_padre_fecha_inicio ON public.encargos_padre(fecha_inicio DESC);
CREATE INDEX IF NOT EXISTS idx_encargos_padre_artesana_id ON public.encargos_padre(artesana_id);