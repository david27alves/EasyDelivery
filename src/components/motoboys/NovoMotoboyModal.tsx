"use client";

import { createMotoboy } from "@/app/actions/motoboys";
import Modal from "@/components/ui/Modal";
import MotoboyForm from "./MotoboyForm";

interface NovoMotoboyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NovoMotoboyModal({ isOpen, onClose }: NovoMotoboyModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Novo motoboy" maxWidth="500px">
      <MotoboyForm action={createMotoboy} onCancel={onClose} isModal />
    </Modal>
  );
}
