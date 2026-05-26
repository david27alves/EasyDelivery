"use client";

import { useActionState } from "react";
import { deleteUser } from "@/app/actions/usuarios";

export default function DeleteUserButton({ userId }: { userId: string }) {
  const [state, formAction, isPending] = useActionState(async () => {
    if (!confirm("Tem certeza que deseja remover este usuário?")) {
      return {};
    }
    return await deleteUser(userId);
  }, {});

  return (
    <form action={formAction}>
      <button 
        type="submit" 
        className="btn btn-danger btn-sm"
        disabled={isPending}
      >
        {isPending ? "Removendo..." : "Remover"}
      </button>
    </form>
  );
}
