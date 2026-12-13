const timetable = document.getElementById("timetable");

const START_HOUR = 8;
const END_HOUR = 20;
const DAYS = 5;

for (let hour = START_HOUR; hour < END_HOUR; hour++) {
    const time = document.createElement("div");
    time.className = "time";
    time.textContent = hour.toString().padStart(2, "0") + ":00";
    timetable.appendChild(time);

    for (let day = 0; day < DAYS; day++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        timetable.appendChild(cell);
    }
}