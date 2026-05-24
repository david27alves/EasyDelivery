import { updateMotoboy } from "@/app/actions/motoboys";
import MotoboyForm from "@/components/motoboys/MotoboyForm";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import adminStyles from "../../../admin.module.css";
import styles from "../motoboys.module.css";

export const metadata = {
  title: "Easy Delivery — Editar motoboy",
};

interface EditarMotoboyPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditarMotoboyPage({ params }: EditarMotoboyPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: motoboy, error } = await supabase
    .from("motoboys")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !motoboy) {
    notFound();
  }

  const updateMotoboyWithId = updateMotoboy.bind(null, id);

  return (
    <>
      <Link href="/admin/cadastro/motoboys" className={styles.backLink}>
        ← Voltar para motoboys
      </Link>

      <h2 className={adminStyles.pageTitle}>Editar motoboy</h2>
      <p className={adminStyles.pageSubtitle}>
        Atualize os dados do motoboy {motoboy.nome}.
      </p>

      <MotoboyForm motoboy={motoboy} action={updateMotoboyWithId} />
    </>
  );
}
