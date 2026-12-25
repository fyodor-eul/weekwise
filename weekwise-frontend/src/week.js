// Works out today's date, and Monday and Sunday of this week
// All three are text like "2026-12-23"
// today:  "2026-12-23"
// monday: "2026-12-21"
// sunday: "2026-12-27"
const getWeek = () => {
  // Turn a date into text: year-month-day
  const toText = (date) => {
    const year = date.getFullYear();  // 2026
    const month = String(date.getMonth() + 1).padStart(2, "0"); // e.g. 05 12
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  const dayNumber = today.getDay(); // 0 for Sunday, 1 for Monday ... to 6
  const daysSinceMonday = dayNumber === 0 ? 6 : dayNumber - 1;

  const monday = new Date();
  monday.setDate(today.getDate() - daysSinceMonday);

  const sunday = new Date();
  sunday.setDate(today.getDate() - daysSinceMonday + 6);

  return {
    today: toText(today),
    monday: toText(monday),
    sunday: toText(sunday),
    daysLeft: 7 - daysSinceMonday, // counts today
  };

};

export default getWeek;
