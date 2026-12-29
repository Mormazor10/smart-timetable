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

const courses = [
    { name: "Intro to CS", color: "#ff8fa3", groups: [
        { day: 0, start: 9, end: 12 },
        { day: 2, start: 14, end: 17 },
    ]},
    { name: "Linear Algebra", color: "#8ab4ff", groups: [
        { day: 1, start: 8, end: 10 },
        { day: 0, start: 10, end: 12 },
    ]},
    { name: "Data Structures", color: "#7fd1c7", groups: [
        { day: 2, start: 12, end: 14 },
        { day: 3, start: 9, end: 11 },
    ]},
    { name: "Physics", color: "#c3e88d", groups: [
        { day: 0, start: 11, end: 13 },
        { day: 4, start: 10, end: 12 },
    ]},
];

function isClash(a, b) {
    return a.day === b.day && a.start < b.end && b.start < a.end;
}

function getConstraints() {
    const daysOff = [];
    document.querySelectorAll(".day-off:checked").forEach(box => {
        daysOff.push(Number(box.value));
    });

    return {
        daysOff: daysOff,
        from: Number(document.getElementById("from").value),
        to: Number(document.getElementById("to").value),
    };
}

function fits(group, c) {
    return !c.daysOff.includes(group.day) && group.start >= c.from && group.end <= c.to;
}

function findSchedules() {
    const c = getConstraints();
    const results = [];
    const chosen = [];

    function search(i) {
        if (i === courses.length) {
            results.push([...chosen]);
            return;
        }

        const course = courses[i];

        for (const group of course.groups) {
            if (!fits(group, c)) {
                continue;
            }

            const lesson = {
                name: course.name,
                color: course.color,
                day: group.day,
                start: group.start,
                end: group.end,
            };

            const hasClash = chosen.some(other => isClash(lesson, other));

            if (!hasClash) {
                chosen.push(lesson);
                search(i + 1);
                chosen.pop();
            }
        }
    }

    search(0);
    return results;
}

function score(schedule) {
    const byDay = {};
    let hours = 0;

    for (const lesson of schedule) {
        if (!byDay[lesson.day]) {
            byDay[lesson.day] = [];
        }
        byDay[lesson.day].push(lesson);
        hours += lesson.end - lesson.start;
    }

    let gaps = 0;

    for (const day in byDay) {
        const list = byDay[day].sort((a, b) => a.start - b.start);
        for (let k = 1; k < list.length; k++) {
            gaps += list[k].start - list[k - 1].end;
        }
    }

    return {
        days: Object.keys(byDay).length,
        gaps: gaps,
        hours: hours,
    };
}

function drawSchedule(schedule) {
    for (const lesson of schedule) {
        const block = document.createElement("div");
        block.className = "lesson";
        block.textContent = lesson.name;
        block.style.gridColumn = lesson.day + 2;
        block.style.gridRow = (lesson.start - START_HOUR + 2) + " / " + (lesson.end - START_HOUR + 2);
        block.style.background = lesson.color;
        timetable.appendChild(block);
    }
}

let schedules = [];
let current = 0;

function show() {
    document.querySelectorAll(".lesson").forEach(block => block.remove());

    if (schedules.length === 0) {
        document.getElementById("count").textContent = "No schedule fits your constraints";
        document.getElementById("stats").textContent = "";
        return;
    }

    const schedule = schedules[current];
    drawSchedule(schedule);

    document.getElementById("count").textContent =
        "Schedule " + (current + 1) + " of " + schedules.length;

    const s = score(schedule);
    document.getElementById("stats").textContent =
        s.days + " days on campus · " + s.gaps + " gap hours · " + s.hours + " weekly hours";
}

function update() {
    schedules = findSchedules();

    const sortBy = document.getElementById("sort").value;
    schedules.sort((a, b) => score(a)[sortBy] - score(b)[sortBy]);

    current = 0;
    show();
}

document.getElementById("next").addEventListener("click", () => {
    if (schedules.length === 0) return;
    current = (current + 1) % schedules.length;
    show();
});

document.getElementById("prev").addEventListener("click", () => {
    if (schedules.length === 0) return;
    current = (current - 1 + schedules.length) % schedules.length;
    show();
});

document.querySelectorAll(".constraints input, .constraints select").forEach(element => {
    element.addEventListener("change", update);
});

update();