import AdminReservationList from "./_components/AdminReservationList";
import AdminMessageList from "./_components/AdminMessageList";
import PasswordGate from "./_components/PasswordGate";
export default function AdminPage() {
  return (
    <PasswordGate>
      <section className="grid gap-5 grid-cols-subgrid col-[full]">
        <AdminReservationList />
        <AdminMessageList />
      </section>
    </PasswordGate>
  );
}
