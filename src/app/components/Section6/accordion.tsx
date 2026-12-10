import SectionTitle from "../global/SectionTitle";
export default function Accordion(){
    return (
      <>
        <SectionTitle title="Faq" />
        <article className="mx-auto tracking-wide w-full max-w-3xl text-xl mt-5 ">
          <details name="facts">
            <summary className="border-2 p-5 px-5  border-border-header ">Where can I find Night club?</summary>
            <p className="p-5 border-2 border-border-header">You'll find us at Kompagnistræde 278, 1265 Copenhagen K. We're in the heart of the city, just a short distance from Nørrebro.</p>
          </details>
          <details name="facts">
            <summary className="border-2 p-5 px-5 border-border-header ">What are Night club's opening hours?</summary>
            <p className="p-5 border-2  border-border-header">We're open four nights a week: Wednesday to Thursday: 10:30 PM to 3:00 AM Saturday to Sunday: 11:00 PM to 5:00 AM</p>
          </details>
          <details name="facts">
            <summary className="border-2 p-5 px-5 border-border-header ">Can I book a table at Night club?</summary>
            <p className="p-5 border-2 border-border-header">Yes, you can reserve a table close to the dance floor and skip the wait. It's perfect for birthdays, reunions, or a night out where you'd rather sit down. Book ahead for Wednesday to Sunday nights through our table reservation page.</p>
          </details>
          <details name="facts">
            <summary className="border-2 p-5 px-5 border-border-header ">What are the prices at Night club?</summary>
            <p className="p-5 border-2 border-border-header">Entry is 50 kr, and drinks start from 150 kr. Table reservations cost 500 kr.. Prices may vary for special events, so check the events page for current pricing.</p>
          </details>
        </article>
      </>
    );
}