"use client";

import { createPedido, updatePedido, type PedidoFormState } from "@/app/actions/pedidos";
import styles from "@/app/admin/pedidos/pedidos.module.css";
import type { Pedido } from "@/types/database";
import { useActionState, useEffect, useState } from "react";
import { IMaskInput } from "react-imask";
//import { NumericFormat } from "react-number-format";

const initialState: PedidoFormState = {};

interface PedidoFormProps {
  pedido?: Pedido;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function PedidoForm({ pedido, onSuccess, onCancel }: PedidoFormProps) {
  const updatePedidoWithId = updatePedido.bind(null, pedido?.id || "");
  const action = pedido ? updatePedidoWithId : createPedido;
  
  const [state, formAction, pending] = useActionState(action, initialState);
  const [pagarNaEntrega, setPagarNaEntrega] = useState(pedido?.pagar_na_entrega || false);
  const [endereco, setEndereco] = useState(pedido?.endereco || "");
  const [bairro, setBairro] = useState(pedido?.bairro || "");
  const [cidade, setCidade] = useState(pedido?.cidade || "");
  const [isSearchingCep, setIsSearchingCep] = useState(false);

  // Formatar data para o input datetime-local (YYYY-MM-DDTHH:mm)
  const formatDefaultDate = () => {
    if (pedido?.created_at) {
      return new Date(pedido.created_at).toISOString().slice(0, 16);
    }
    const now = new Date();
    // Ajustar para o timezone local antes de extrair a string
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  const handleCepChange = async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, "");
    if (cleanCep.length === 8) {
      setIsSearchingCep(true);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setEndereco(data.logradouro);
          setBairro(data.bairro);
          setCidade(data.localidade);
        }
      } catch (error) {
        console.error("Erro ao buscar CEP:", error);
      } finally {
        setIsSearchingCep(false);
      }
    }
  };

  useEffect(() => {
    if (!pending && !state.error && state.success) {
      onSuccess?.();
    }
  }, [pending, state.error, state.success, onSuccess]);

  return (
    <form action={formAction} style={{ width: "100%" }}>
      {state.error && <div className={styles.error}>{state.error}</div>}

      <div className={styles.formStack}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="numero_pedido">
              Número do Pedido (opcional)
            </label>
            <input
              id="numero_pedido"
              name="numero_pedido"
              type="number"
              defaultValue={pedido?.numero_pedido || ""}
              className={styles.formInput}
              placeholder="Deixe vazio para gerar automaticamente"
            />
          </div>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="created_at">
              Data e Horário *
            </label>
            <input
              id="created_at"
              name="created_at"
              type="datetime-local"
              required
              defaultValue={formatDefaultDate()}
              className={styles.formInput}
            />
          </div>
        </div>

        {/* Customer Section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="cliente_nome">
              Nome do Cliente *
            </label>
            <input
              id="cliente_nome"
              name="cliente_nome"
              type="text"
              required
              defaultValue={pedido?.cliente_nome || ""}
              className={styles.formInput}
              placeholder="Nome completo"
            />
          </div>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="cliente_telefone">
              Telefone do Cliente *
            </label>
            <IMaskInput
              mask="(00) 00000-0000"
              id="cliente_telefone"
              name="cliente_telefone"
              type="tel"
              required
              defaultValue={pedido?.cliente_telefone || ""}
              className={styles.formInput}
              placeholder="(00) 00000-0000"
            />
          </div>
        </div>

        {/* Address Section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="cep">
              CEP *
            </label>
            <IMaskInput
              mask="00000-000"
              id="cep"
              name="cep"
              type="text"
              required
              defaultValue={pedido?.cep || ""}
              className={styles.formInput}
              placeholder="00000-000"
              onAccept={(value) => handleCepChange(value)}
            />
          </div>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="endereco">
              Endereço *
            </label>
            <input
              id="endereco"
              name="endereco"
              type="text"
              required
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              disabled={isSearchingCep}
              className={styles.formInput}
              placeholder={isSearchingCep ? "Buscando endereço..." : "Rua"}
            />
          </div>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="numero">
              Número *
            </label>
            <input
              id="numero"
              name="numero"
              type="text"
              required
              defaultValue={pedido?.numero || ""}
              className={styles.formInput}
              placeholder="Nº"
            />
          </div>
        </div>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="bairro">
              Bairro *
            </label>
            <input
              id="bairro"
              name="bairro"
              type="text"
              required
              value={bairro}
              onChange={(e) => setBairro(e.target.value)}
              disabled={isSearchingCep}
              className={styles.formInput}
              placeholder={isSearchingCep ? "..." : "Bairro"}
            />
          </div>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="cidade">
              Cidade *
            </label>
            <input
              id="cidade"
              name="cidade"
              type="text"
              required
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              disabled={isSearchingCep}
              className={styles.formInput}
              placeholder={isSearchingCep ? "..." : "Cidade"}
            />
          </div>
        </div>

        {/* Payment Section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="valor_total">
              Valor Total (R$) *
            </label>
            <input
              id="valor_total"
              name="valor_total"
              type="number"
              step="0.01"
              required
              className={styles.formInput}
              placeholder="0,00"
              defaultValue={pedido?.valor_total}
            />
          </div>
          <div className={styles.formField} style={{ justifyContent: "flex-end" }}>
            <label className={styles.formCheckbox} style={{ height: "100%", paddingBottom: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                name="pagar_na_entrega"
                checked={pagarNaEntrega}
                onChange={(e) => setPagarNaEntrega(e.target.checked)}
              />
              Pagar na entrega
            </label>
          </div>
        </div>

        {pagarNaEntrega && (
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="forma_pagamento">
              Forma de Pagamento *
            </label>
            <select
              id="forma_pagamento"
              name="forma_pagamento"
              required
              defaultValue={pedido?.forma_pagamento || ""}
              className={styles.formInput}
            >
              <option value="">Selecione...</option>
              <option value="dinheiro">Dinheiro</option>
              <option value="pix">PIX</option>
              <option value="cartao_debito">Cartão de Débito</option>
              <option value="cartao_credito">Cartão de Crédito</option>
            </select>
          </div>
        )}

        {pedido && (
          <div className={styles.formField}>
            <label className={styles.formLabel} htmlFor="status">
              Status *
            </label>
            <select
              id="status"
              name="status"
              required
              defaultValue={pedido.status}
              className={styles.formInput}
            >
              <option value="pendente">Pendente</option>
              <option value="em_preparacao">Em Preparação</option>
              <option value="pronto">Pronto</option>
              <option value="em_andamento">Em Andamento</option>
              <option value="saindo_entrega">Saiu para Entrega</option>
              <option value="entregue">Entregue</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </div>
        )}

        <div className={styles.formActions}>
          <button
            type="submit"
            className={styles.primaryBtn}
            disabled={pending}
            style={{ flex: 1 }}
          >
            {pending ? "Salvando…" : pedido ? "Salvar alterações" : "Criar pedido"}
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={onCancel}
            disabled={pending}
          >
            Cancelar
          </button>
        </div>
      </div>
    </form>
  );
}
