import { getAllReservations } from "@/app/actions/actions";
import { Reservation } from "@/app/booktable/_components/tables";
import AdminReservationCard from "./AdminReservationCard";

const AdminReservationList = async () => {
  const reservations: Reservation[] = await getAllReservations();

  const sorted = reservations.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  return (
    <section className="col-[content-start/center] flex flex-col gap-20 mt-10">
      <h2 className="place-self-center">Upcoming Reservations</h2>
      <div className=" gap-4 flex flex-col overflow-y-scroll h-[60%] scrollbar-thumb-(--pink) scrollbar-track-(--black)">
        {sorted.map((r, index) => (
          <AdminReservationCard key={index} r={r} />
        ))}
      </div>
    </section>
  );
};

export default AdminReservationList;
