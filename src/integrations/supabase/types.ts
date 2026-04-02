export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      artesanas: {
        Row: {
          created_at: string
          id: string
          nombre: string
          notas: string | null
          telefono: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          nombre: string
          notas?: string | null
          telefono?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
          notas?: string | null
          telefono?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      aumentos_hilo: {
        Row: {
          color: string
          created_at: string
          encargo_id: string
          id: string
          inventario_hilo_id: string | null
          motivo: string | null
          peso_kg: number
        }
        Insert: {
          color: string
          created_at?: string
          encargo_id: string
          id?: string
          inventario_hilo_id?: string | null
          motivo?: string | null
          peso_kg: number
        }
        Update: {
          color?: string
          created_at?: string
          encargo_id?: string
          id?: string
          inventario_hilo_id?: string | null
          motivo?: string | null
          peso_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "aumentos_hilo_encargo_id_fkey"
            columns: ["encargo_id"]
            isOneToOne: false
            referencedRelation: "encargos_padre"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "aumentos_hilo_inventario_hilo_id_fkey"
            columns: ["inventario_hilo_id"]
            isOneToOne: false
            referencedRelation: "inventario_hilo"
            referencedColumns: ["id"]
          },
        ]
      }
      colores_hijo: {
        Row: {
          color: string
          created_at: string
          encargo_id: string
          id: string
          inventario_hilo_id: string | null
          peso_kg: number
        }
        Insert: {
          color: string
          created_at?: string
          encargo_id: string
          id?: string
          inventario_hilo_id?: string | null
          peso_kg: number
        }
        Update: {
          color?: string
          created_at?: string
          encargo_id?: string
          id?: string
          inventario_hilo_id?: string | null
          peso_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "colores_hijo_encargo_id_fkey"
            columns: ["encargo_id"]
            isOneToOne: false
            referencedRelation: "encargos_padre"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colores_hijo_inventario_hilo_id_fkey"
            columns: ["inventario_hilo_id"]
            isOneToOne: false
            referencedRelation: "inventario_hilo"
            referencedColumns: ["id"]
          },
        ]
      }
      deudas_artesanas: {
        Row: {
          artesana_id: string
          created_at: string
          encargo_id: string
          faltante_kg: number
          id: string
          monto_bs: number
          pagado: boolean
        }
        Insert: {
          artesana_id: string
          created_at?: string
          encargo_id: string
          faltante_kg: number
          id?: string
          monto_bs: number
          pagado?: boolean
        }
        Update: {
          artesana_id?: string
          created_at?: string
          encargo_id?: string
          faltante_kg?: number
          id?: string
          monto_bs?: number
          pagado?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "deudas_artesanas_artesana_id_fkey"
            columns: ["artesana_id"]
            isOneToOne: false
            referencedRelation: "artesanas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deudas_artesanas_encargo_id_fkey"
            columns: ["encargo_id"]
            isOneToOne: false
            referencedRelation: "encargos_padre"
            referencedColumns: ["id"]
          },
        ]
      }
      encargos_padre: {
        Row: {
          artesana_id: string
          cantidad_prendas: number
          conos_finales: number | null
          created_at: string
          desc_hilo_bs: number | null
          es_merma: boolean | null
          es_muestra: boolean
          estado: Database["public"]["Enums"]["estado_encargo"]
          fecha_fin: string | null
          fecha_inicio: string
          foto_muestra_url: string | null
          hilo_dado_kg: number
          hilo_faltante_kg: number | null
          id: string
          peso_balanza_final_kg: number | null
          peso_prenda_final_kg: number | null
          prenda: string
          talla: Database["public"]["Enums"]["talla_tipo"]
          ticket_num: number
          tienda_id: string
          updated_at: string
        }
        Insert: {
          artesana_id: string
          cantidad_prendas?: number
          conos_finales?: number | null
          created_at?: string
          desc_hilo_bs?: number | null
          es_merma?: boolean | null
          es_muestra?: boolean
          estado?: Database["public"]["Enums"]["estado_encargo"]
          fecha_fin?: string | null
          fecha_inicio?: string
          foto_muestra_url?: string | null
          hilo_dado_kg?: number
          hilo_faltante_kg?: number | null
          id?: string
          peso_balanza_final_kg?: number | null
          peso_prenda_final_kg?: number | null
          prenda: string
          talla: Database["public"]["Enums"]["talla_tipo"]
          ticket_num?: number
          tienda_id: string
          updated_at?: string
        }
        Update: {
          artesana_id?: string
          cantidad_prendas?: number
          conos_finales?: number | null
          created_at?: string
          desc_hilo_bs?: number | null
          es_merma?: boolean | null
          es_muestra?: boolean
          estado?: Database["public"]["Enums"]["estado_encargo"]
          fecha_fin?: string | null
          fecha_inicio?: string
          foto_muestra_url?: string | null
          hilo_dado_kg?: number
          hilo_faltante_kg?: number | null
          id?: string
          peso_balanza_final_kg?: number | null
          peso_prenda_final_kg?: number | null
          prenda?: string
          talla?: Database["public"]["Enums"]["talla_tipo"]
          ticket_num?: number
          tienda_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "encargos_padre_artesana_id_fkey"
            columns: ["artesana_id"]
            isOneToOne: false
            referencedRelation: "artesanas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encargos_padre_tienda_id_fkey"
            columns: ["tienda_id"]
            isOneToOne: false
            referencedRelation: "tiendas"
            referencedColumns: ["id"]
          },
        ]
      }
      fichas_tecnicas: {
        Row: {
          created_at: string
          encargo_id: string
          id: string
          peso_total_kg: number
          prenda: string
          talla: Database["public"]["Enums"]["talla_tipo"]
          version: number
        }
        Insert: {
          created_at?: string
          encargo_id: string
          id?: string
          peso_total_kg: number
          prenda: string
          talla: Database["public"]["Enums"]["talla_tipo"]
          version?: number
        }
        Update: {
          created_at?: string
          encargo_id?: string
          id?: string
          peso_total_kg?: number
          prenda?: string
          talla?: Database["public"]["Enums"]["talla_tipo"]
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "fichas_tecnicas_encargo_id_fkey"
            columns: ["encargo_id"]
            isOneToOne: false
            referencedRelation: "encargos_padre"
            referencedColumns: ["id"]
          },
        ]
      }
      fichas_tecnicas_colores: {
        Row: {
          color: string
          ficha_id: string
          id: string
          peso_kg: number
          porcentaje: number
        }
        Insert: {
          color: string
          ficha_id: string
          id?: string
          peso_kg: number
          porcentaje: number
        }
        Update: {
          color?: string
          ficha_id?: string
          id?: string
          peso_kg?: number
          porcentaje?: number
        }
        Relationships: [
          {
            foreignKeyName: "fichas_tecnicas_colores_ficha_id_fkey"
            columns: ["ficha_id"]
            isOneToOne: false
            referencedRelation: "fichas_tecnicas"
            referencedColumns: ["id"]
          },
        ]
      }
      inventario_hilo: {
        Row: {
          codigo: string
          color: string
          created_at: string
          empresa_origen: string | null
          fecha_registro: string | null
          id: string
          lote: string | null
          material: string
          peso_disponible_kg: number
          peso_total_kg: number
          precio_kg_bs: number | null
          stock_actual_kg: number
          titulo: string | null
          updated_at: string
        }
        Insert: {
          codigo?: string
          color: string
          created_at?: string
          empresa_origen?: string | null
          fecha_registro?: string | null
          id?: string
          lote?: string | null
          material: string
          peso_disponible_kg?: number
          peso_total_kg?: number
          precio_kg_bs?: number | null
          stock_actual_kg?: number
          titulo?: string | null
          updated_at?: string
        }
        Update: {
          codigo?: string
          color?: string
          created_at?: string
          empresa_origen?: string | null
          fecha_registro?: string | null
          id?: string
          lote?: string | null
          material?: string
          peso_disponible_kg?: number
          peso_total_kg?: number
          precio_kg_bs?: number | null
          stock_actual_kg?: number
          titulo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      inventario_tienda: {
        Row: {
          cantidad: number
          cantidad_vendida: number
          created_at: string
          encargo_id: string
          id: string
          prenda: string
          talla: Database["public"]["Enums"]["talla_tipo"]
          tienda_id: string
          updated_at: string
        }
        Insert: {
          cantidad: number
          cantidad_vendida?: number
          created_at?: string
          encargo_id: string
          id?: string
          prenda: string
          talla: Database["public"]["Enums"]["talla_tipo"]
          tienda_id: string
          updated_at?: string
        }
        Update: {
          cantidad?: number
          cantidad_vendida?: number
          created_at?: string
          encargo_id?: string
          id?: string
          prenda?: string
          talla?: Database["public"]["Enums"]["talla_tipo"]
          tienda_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventario_tienda_encargo_id_fkey"
            columns: ["encargo_id"]
            isOneToOne: false
            referencedRelation: "encargos_padre"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventario_tienda_tienda_id_fkey"
            columns: ["tienda_id"]
            isOneToOne: false
            referencedRelation: "tiendas"
            referencedColumns: ["id"]
          },
        ]
      }
      pagos_tienda: {
        Row: {
          created_at: string
          id: string
          monto_bs: number
          notas: string | null
          referencia: string | null
          tienda_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          monto_bs: number
          notas?: string | null
          referencia?: string | null
          tienda_id: string
        }
        Update: {
          created_at?: string
          id?: string
          monto_bs?: number
          notas?: string | null
          referencia?: string | null
          tienda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pagos_tienda_tienda_id_fkey"
            columns: ["tienda_id"]
            isOneToOne: false
            referencedRelation: "tiendas"
            referencedColumns: ["id"]
          },
        ]
      }
      tiendas: {
        Row: {
          contacto: string | null
          created_at: string
          direccion: string | null
          id: string
          nombre: string
          tipo: string
          updated_at: string
        }
        Insert: {
          contacto?: string | null
          created_at?: string
          direccion?: string | null
          id?: string
          nombre: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          contacto?: string | null
          created_at?: string
          direccion?: string | null
          id?: string
          nombre?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      estado_encargo: "activo" | "en_conciliacion" | "finalizado" | "entregado"
      talla_tipo: "XS" | "S" | "M" | "L" | "XL" | "UNICA"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      estado_encargo: ["activo", "en_conciliacion", "finalizado", "entregado"],
      talla_tipo: ["XS", "S", "M", "L", "XL", "UNICA"],
    },
  },
} as const
