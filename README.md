# Smart Timetable Builder

A web app that finds every clash-free weekly schedule for a university semester.
Enter your courses and their possible time slots, set your preferences, and the app
searches all combinations and ranks the best ones.

**Live demo:** https://mormazor10.github.io/smart-timetable/

## Features

- **Add your own courses**: each course can have several time options (groups)
- **Clash-free search**: finds every combination where no two lessons overlap
- **Constraints**: block days off and limit the earliest and latest hours
- **Ranking**: sort schedules by fewest days on campus or fewest gap hours
- **Stats** for each schedule: days on campus, gap hours, weekly hours
- **Saved in the browser**: your courses stay after a refresh (localStorage)

## How it works

The core is a **backtracking search**:

1. **Filter early**: time options that break the user's constraints are skipped before the search, which keeps the search small.
2. **Pick and check**: for each course, the algorithm tries one time option at a time and checks it against the lessons already chosen.
3. **Backtrack**: if an option clashes, it is skipped. After exploring an option, the algorithm removes it and tries the next one.
4. **Collect and rank**: every complete combination is saved, scored and sorted.

Two lessons clash when they are on the same day and their time ranges overlap:
`a.start < b.end && b.start < a.end`

In the worst case the number of combinations grows exponentially with the number of courses,
but filtering and pruning clashes early cut most of the search tree in practice.

## Built with

- HTML
- CSS (CSS Grid for the weekly timetable)
- JavaScript (no frameworks or libraries)

## Run locally

1. Clone the repository.
2. Open `index.html` in a browser, or use the Live Server extension in VS Code.

## What I learned

- Building a page structure with HTML and laying it out with CSS Grid and Flexbox
- Generating page elements with JavaScript instead of writing them by hand
- Recursion and backtracking for searching combinations
- Interval overlap checks
- Handling user events (clicks, form submit, changes)
- Input validation, and using `textContent` instead of `innerHTML` to avoid injecting code
- Saving data with `localStorage`
- Working with Git and GitHub, and finding bugs with VS Code's Problems panel

## Ideas for next steps

- Support half hours (for example 10:30)
- Courses with both a lecture and a tutorial that must be chosen together
- A layout that fits small phone screens
- Hebrew interface option