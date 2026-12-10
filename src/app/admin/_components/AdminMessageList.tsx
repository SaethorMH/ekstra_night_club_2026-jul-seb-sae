import { getAllContact } from "@/app/actions/actions";
import AdminMessageCard from "./AdminMessageCard";
import { contact } from "@/app/contact/_components/ContactForm";

const AdminMessageList = async () => {
  const messages: contact[] = await getAllContact();

  const sorted = messages.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  return (
    <section className="col-[center/content-end] flex flex-col gap-20 mt-10">
      <h2 className="place-self-center">Recent Messages</h2>
      <div className=" gap-4 flex flex-col overflow-y-scroll h-[60%] scrollbar-thumb-(--pink) scrollbar-track-(--black)">
        {sorted.map((m, index) => (
          <AdminMessageCard key={index} m={m} />
        ))}
      </div>
    </section>
  );
};

export default AdminMessageList;
