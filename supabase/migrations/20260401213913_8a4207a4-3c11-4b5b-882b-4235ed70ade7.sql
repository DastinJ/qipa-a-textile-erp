CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TABLE public.artesanas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  telefono TEXT,
  notas TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.artesanas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_artesanas" ON public.artesanas FOR ALL USING (true) WITH CHECK (true);
CREATE TRIGGER update_artesanas_ts BEFORE UPDATE ON public.artesanas FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TABLE public.tiendas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL UNIQUE,
  direccion TEXT,
  contacto TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.tiendas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_tiendas" ON public.tiendas FOR ALL USING (true) WITH CHECK (true);
CREATE TRIGGER update_tiendas_ts BEFORE UPDATE ON public.tiendas FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

INSERT INTO public.tiendas (nombre) VALUES ('Kanatofs'), ('Walisuma'), ('Tienda Oxfam'), ('Carla'), ('Spiros');

CREATE TABLE public.inventario_hilo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  material TEXT NOT NULL CHECK (material IN ('alpaca', 'algodon')),
  color TEXT NOT NULL,
  lote TEXT,
  titulo TEXT,
  peso_total_kg NUMERIC(10,3) NOT NULL CHECK (peso_total_kg >= 0),
  peso_disponible_kg NUMERIC(10,3) NOT NULL CHECK (peso_disponible_kg >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.inventario_hilo ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_inventario" ON public.inventario_hilo FOR ALL USING (true) WITH CHECK (true);
CREATE TRIGGER update_inventario_ts BEFORE UPDATE ON public.inventario_hilo FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TYPE public.estado_encargo AS ENUM ('activo', 'en_conciliacion', 'finalizado', 'entregado');
CREATE TYPE public.talla_tipo AS ENUM ('XS', 'S', 'M', 'L', 'XL', 'UNICA');

CREATE TABLE public.encargos_padre (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_num SERIAL,
  artesana_id UUID NOT NULL REFERENCES public.artesanas(id),
  tienda_id UUID NOT NULL REFERENCES public.tiendas(id),
  prenda TEXT NOT NULL,
  talla talla_tipo NOT NULL,
  es_muestra BOOLEAN NOT NULL DEFAULT false,
  estado estado_encargo NOT NULL DEFAULT 'activo',
  foto_muestra_url TEXT,
  hilo_dado_kg NUMERIC(10,3) NOT NULL DEFAULT 0,
  peso_prenda_final_kg NUMERIC(10,3),
  peso_balanza_final_kg NUMERIC(10,3),
  conos_finales INTEGER,
  hilo_faltante_kg NUMERIC(10,3),
  es_merma BOOLEAN,
  desc_hilo_bs NUMERIC(10,2) DEFAULT 0,
  cantidad_prendas INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.encargos_padre ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_encargos" ON public.encargos_padre FOR ALL USING (true) WITH CHECK (true);
CREATE TRIGGER update_encargos_ts BEFORE UPDATE ON public.encargos_padre FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TABLE public.colores_hijo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  encargo_id UUID NOT NULL REFERENCES public.encargos_padre(id) ON DELETE CASCADE,
  inventario_hilo_id UUID REFERENCES public.inventario_hilo(id),
  color TEXT NOT NULL,
  peso_kg NUMERIC(10,3) NOT NULL CHECK (peso_kg > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.colores_hijo ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_colores" ON public.colores_hijo FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE public.aumentos_hilo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  encargo_id UUID NOT NULL REFERENCES public.encargos_padre(id) ON DELETE CASCADE,
  inventario_hilo_id UUID REFERENCES public.inventario_hilo(id),
  color TEXT NOT NULL,
  peso_kg NUMERIC(10,3) NOT NULL CHECK (peso_kg > 0),
  motivo TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.aumentos_hilo ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_aumentos" ON public.aumentos_hilo FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE public.deudas_artesanas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artesana_id UUID NOT NULL REFERENCES public.artesanas(id),
  encargo_id UUID NOT NULL REFERENCES public.encargos_padre(id),
  faltante_kg NUMERIC(10,3) NOT NULL,
  monto_bs NUMERIC(10,2) NOT NULL,
  pagado BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.deudas_artesanas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_deudas" ON public.deudas_artesanas FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE public.fichas_tecnicas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  encargo_id UUID NOT NULL REFERENCES public.encargos_padre(id),
  prenda TEXT NOT NULL,
  talla talla_tipo NOT NULL,
  peso_total_kg NUMERIC(10,3) NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.fichas_tecnicas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_fichas" ON public.fichas_tecnicas FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE public.fichas_tecnicas_colores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ficha_id UUID NOT NULL REFERENCES public.fichas_tecnicas(id) ON DELETE CASCADE,
  color TEXT NOT NULL,
  porcentaje NUMERIC(5,2) NOT NULL CHECK (porcentaje >= 0 AND porcentaje <= 100),
  peso_kg NUMERIC(10,3) NOT NULL
);
ALTER TABLE public.fichas_tecnicas_colores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_fichas_colores" ON public.fichas_tecnicas_colores FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE public.inventario_tienda (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tienda_id UUID NOT NULL REFERENCES public.tiendas(id),
  encargo_id UUID NOT NULL REFERENCES public.encargos_padre(id),
  prenda TEXT NOT NULL,
  talla talla_tipo NOT NULL,
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  cantidad_vendida INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.inventario_tienda ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_inv_tienda" ON public.inventario_tienda FOR ALL USING (true) WITH CHECK (true);
CREATE TRIGGER update_inv_tienda_ts BEFORE UPDATE ON public.inventario_tienda FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TABLE public.pagos_tienda (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tienda_id UUID NOT NULL REFERENCES public.tiendas(id),
  monto_bs NUMERIC(10,2) NOT NULL CHECK (monto_bs > 0),
  referencia TEXT,
  notas TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.pagos_tienda ENABLE ROW LEVEL SECURITY;
CREATE POLICY "allow_all_pagos" ON public.pagos_tienda FOR ALL USING (true) WITH CHECK (true);