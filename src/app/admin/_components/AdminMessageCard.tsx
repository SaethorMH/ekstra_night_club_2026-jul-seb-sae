import { FormattingDate } from "@/app/booktable/_components/tables";
import { getOneEventById } from "@/app/actions/actions";
import { tables } from "@/app/booktable/_components/tables";
import { Reservation } from "@/app/booktable/_components/tables";
import { contact } from "@/app/contact/_components/ContactForm";
type Props = {
  m: contact;
};

const AdminMessageCard = async ({ m }: Props) => {
  const datetime = FormattingDate(m.date);

  return (
    <div className="bg-(--pink)">
      <article className="grid grid-cols-2 bg-[url(/assets/background_images/pattern_bg.jpg)] w-full p-5 transition-discrete duration-200 hover:cornerShape border-y-2 border-(--pink)">
        <div className=" place-self-center">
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

        <p className="  text-2xl place-self-center">{m.name}</p>
        <p className="Italic">"{m.content}"</p>
        <p> {m.email}</p>
      </article>
    </div>
  );
};

export default AdminMessageCard;
