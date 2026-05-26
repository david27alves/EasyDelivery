export type Tenant = {
  id: string;
  nome: string;
  created_at: string;
};

export type Profile = {
  id: string;
  username: string;
  tenant_id: string;
  created_at: string;
};

export type Motoboy = {
  id: string;
  tenant_id: string;
  nome: string;
  telefone: string;
  placa: string | null;
  ativo: boolean;
  created_at: string;
  updated_at: string;
};

export type PedidoStatus =
  | "pendente"
  | "em_preparacao"
  | "pronto"
  | "em_andamento"
  | "saindo_entrega"
  | "entregue"
  | "cancelado";

export type Pedido = {
  id: string;
  tenant_id: string;
  numero_pedido: number;
  cliente_nome: string;
  cliente_telefone: string;
  endereco: string;
  cidade: string;
  cep: string;
  numero: string;
  bairro: string;
  pagar_na_entrega: boolean;
  forma_pagamento: string | null;
  valor_total: number;
  status: PedidoStatus;
  motoboy_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      tenants: {
        Row: Tenant;
        Insert: Pick<Tenant, "nome">;
        Update: Partial<Pick<Tenant, "nome">>;
      };
      profiles: {
        Row: Profile;
        Insert: Pick<Profile, "id" | "username" | "tenant_id"> & {
          created_at?: string;
        };
        Update: Partial<Pick<Profile, "username" | "tenant_id">>;
      };
      motoboys: {
        Row: Motoboy;
        Insert: Pick<Motoboy, "nome" | "telefone" | "tenant_id"> & {
          placa?: string | null;
          ativo?: boolean;
        };
        Update: Partial<
          Pick<Motoboy, "nome" | "telefone" | "placa" | "ativo" | "tenant_id">
        >;
      };
      pedidos: {
        Row: Pedido;
        Insert: Omit<Pedido, "id" | "created_at" | "updated_at"> & {
          numero_pedido?: number;
        };
        Update: Partial<
          Omit<
            Pedido,
            "id" | "numero_pedido" | "created_at" | "updated_at" | "tenant_id"
          >
        >;
      };
    };
  };
};
