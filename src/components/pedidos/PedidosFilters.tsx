"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Motoboy } from "@/types/database";
import { formatStatus } from "@/lib/pedidos/format";
import styles from "@/app/admin/pedidos/pedidos.module.css";
import { useState, useRef, useEffect } from "react";

interface PedidosFiltersProps {
  motoboys: Motoboy[];
}

interface MultiSelectProps {
  label: string;
  options: { label: string; value: string }[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  placeholder: string;
}

function MultiSelect({
  label,
  options,
  selectedValues,
  onChange,
  placeholder,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (value: string) => {
    const newValues = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];
    onChange(newValues);
  };

  const displayLabel =
    selectedValues.length === 0
      ? placeholder
      : selectedValues.length === 1
      ? options.find((o) => o.value === selectedValues[0])?.label
      : `${selectedValues.length} selecionados`;

  return (
    <div className={styles.filterField} ref={containerRef}>
      <label className={styles.filterLabel}>{label}</label>
      <div className={styles.multiSelectWrapper}>
        <button
          type="button"
          className={styles.multiSelectToggle}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{displayLabel}</span>
          <span>{isOpen ? "▲" : "▼"}</span>
        </button>
        {isOpen && (
          <div className={styles.multiSelectDropdown}>
            {options.map((option) => (
              <label key={option.value} className={styles.multiSelectOption}>
                <input
                  type="checkbox"
                  checked={selectedValues.includes(option.value)}
                  onChange={() => toggleOption(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PedidosFilters({ motoboys }: PedidosFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleFilterChange = (name: string, value: string | string[]) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(name);

    if (Array.isArray(value)) {
      value.forEach((v) => params.append(name, v));
    } else if (value) {
      params.set(name, value);
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push(pathname);
  };

  const currentNumero = searchParams.get("numero") || "";
  const currentStatus = searchParams.getAll("status");
  const currentData = searchParams.get("data") || "";
  const currentMotoboys = searchParams.getAll("motoboy");

  const statusOptions = [
    { value: "pendente", label: formatStatus("pendente") },
    { value: "em_preparacao", label: formatStatus("em_preparacao") },
    { value: "pronto", label: formatStatus("pronto") },
    { value: "em_andamento", label: formatStatus("em_andamento") },
    { value: "saindo_entrega", label: formatStatus("saindo_entrega") },
    { value: "entregue", label: formatStatus("entregue") },
    { value: "cancelado", label: formatStatus("cancelado") },
  ];

  const motoboyOptions = motoboys.map((m) => ({
    value: m.id,
    label: m.nome,
  }));

  return (
    <div className={styles.filtersWrapper}>
      <div className={styles.filtersGrid}>
        <div className={styles.filterField}>
          <label className={styles.filterLabel}>Número</label>
          <input
            type="number"
            className={styles.filterInput}
            placeholder="Ex: 1001"
            value={currentNumero}
            onChange={(e) => handleFilterChange("numero", e.target.value)}
          />
        </div>

        <div className={styles.filterField}>
          <label className={styles.filterLabel}>Data</label>
          <input
            type="date"
            className={styles.filterInput}
            value={currentData}
            onChange={(e) => handleFilterChange("data", e.target.value)}
          />
        </div>

        <MultiSelect
          label="Status"
          placeholder="Todos os status"
          options={statusOptions}
          selectedValues={currentStatus}
          onChange={(values) => handleFilterChange("status", values)}
        />

        <MultiSelect
          label="Motoboy"
          placeholder="Todos os motoboys"
          options={motoboyOptions}
          selectedValues={currentMotoboys}
          onChange={(values) => handleFilterChange("motoboy", values)}
        />
      </div>
      {(currentNumero ||
        currentStatus.length > 0 ||
        currentData ||
        currentMotoboys.length > 0) && (
        <button className={styles.clearFilters} onClick={clearFilters}>
          Limpar filtros
        </button>
      )}
    </div>
  );
}
