import { FormattingDate } from "@/app/booktable/_components/tables";
import { getOneEventById } from "@/app/actions/actions";
import { tables } from "@/app/booktable/_components/tables";
import { Reservation } from "@/app/booktable/_components/tables";
import { div } from "motion/react-client";
type Props = {
  r: Reservation;
};

const AdminReservationCard = async ({ r }: Props) => {
  const datetime = FormattingDate(r.date);
  const event = await getOneEventById(r.eventId);
  const table = tables[Number(r.table) - 1];
  return (
    <div className="bg-(--pink)">
      <article className="grid grid-cols-2 bg-[url(/assets/background_images/pattern_bg.jpg)] w-full p-5 transition-discrete duration-200 hover:cornerShape border-y-2 border-(--pink)">
        <div className=" place-self-center">
          <h4 className="">{event.title}</h4>
          <p className="flex w-fit gap-2 place-self-center">
            <span>
              {datetime.date} {datetime.monthText}
            </span>
            |
            <span className="text-(--pink)">
              {datetime.hour}:{datetime.minute}
            </span>
          </p>
        </div>
        <p className=" italic text-2xl place-self-center">{r.name}</p>
        <div className="h-full flex flex-col justify-evenly place-self-center">
          <p>
            Table Nr.{r.table} (Holds {table.maxGuests})
          </p>
          <p>Number of Guests: {r.guests}</p>
        </div>

        <div className="   -col-end-1 flex flex-col w-fit place-self-center">
          <p>Contact:</p>
          <p> {r.email}</p>

          <p> {r.phone}</p>
        </div>
      </article>
    </div>
  );
};

export default AdminReservationCard;
