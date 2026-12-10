const hours = [
  { day: "Wednesday", time: "22:30 - 03:00" },
  { day: "Thursday", time: "22:30 - 03:00" },
  { day: "Friday", time: "Closed" },
  { day: "Saturday", time: "23:00 - 05:00" },
  { day: "Sunday", time: "23:00 - 05:00" },
];

export default function OpeningHoures() {
  return (
    <section className="col-[full] flex flex-col items-center gap-8">
      <h2> <span className="text-(--pink)">03</span> | Opening houres </h2> <div className="grid gap-6">
        
        {hours.map((item) => (
          <div key={item.day} className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-3">
            <span className="justify-self-end text-(--pink)">{item.day}</span>
            <span>|</span>
            <span className="justify-self-start">{item.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
// Lavet med AI