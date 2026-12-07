import { AdminShell } from "@/components/admin/admin-shell";
import { createSeedStore } from "@/components/admin/seed";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const seedStore = createSeedStore();

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto overscroll-contain bg-[#F0EDE6]">
      <AdminShell seedStore={seedStore} />
    </div>
  );
}
