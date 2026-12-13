const timetable = document.getElementById("timetable");

const START_HOUR = 8;
const END_HOUR = 20;
const DAYS = 5;

for (let hour = START_HOUR; hour < END_HOUR; hour++) {
    const time = document.createElement("div");
    time.className = "time";
    time.textContent = hour.toString().padStart(2, "0") + ":00";
    time.style.gridRow = hour - START_HOUR + 2;
    timetable.appendChild(time);

    for (let day = 0; day < DAYS; day++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.style.gridRow = hour - START_HOUR + 2;
        cell.style.gridColumn = day + 2;
        timetable.appendChild(cell);
    }
}

const lessons = [
    { name: "Intro to CS", day: 0, start: 9, end: 12, color: "#ff8fa3" },
    { name: "Linear Algebra", day: 1, start: 8, end: 10, color: "#8ab4ff" },
    { name: "Data Structures", day: 2, start: 12, end: 14, color: "#7fd1c7" },
    { name: "Calculus 1", day: 3, start: 16, end: 19, color: "#f6c26b" },
];

for (const lesson of lessons) {
    const block = document.createElement("div");
    block.className = "lesson";
    block.textContent = lesson.name;
    block.style.gridColumn = lesson.day + 2;
    block.style.gridRow = (lesson.start - START_HOUR + 2) + " / " + (lesson.end - START_HOUR + 2);
    block.style.background = lesson.color;
    timetable.appendChild(block);
}