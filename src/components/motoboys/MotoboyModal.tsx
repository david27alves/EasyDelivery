"use client";

import { createMotoboy, updateMotoboy } from "@/app/actions/motoboys";
import Modal from "@/components/ui/Modal";
import type { Motoboy } from "@/types/database";
import MotoboyForm from "./MotoboyForm";

interface MotoboyModalProps {
  isOpen: boolean;
  onClose: () => void;
  motoboy?: Motoboy;
}

export default function MotoboyModal({ isOpen, onClose, motoboy }: MotoboyModalProps) {
  const isEditing = !!motoboy;
  const action = isEditing 
    ? updateMotoboy.bind(null, motoboy.id) 
    : createMotoboy;

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={isEditing ? "Editar motoboy" : "Novo motoboy"} 
      maxWidth="500px"
    >
      <MotoboyForm 
        motoboy={motoboy} 
        action={action} 
        onCancel={onClose} 
        isModal 
      />
    </Modal>
  );
}
