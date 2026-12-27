
// Bestieeee Countdown ♡
// Birthday: 04 January 2027
// Timezone: India Standard Time (IST)

const birthdayMonth = 0; // January (0 = January)
const birthdayDay = 4;

const timeZone = "Asia/Kolkata";

const elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
    birthdayMessage: document.getElementById("birthdayMessage")
};

// Get current date and time in IST
function getISTDate() {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).formatToParts(new Date());

    const values = {};

    parts.forEach(part => {
        values[part.type] = Number(part.value);
    });

    return values;
}

// Convert an IST calendar date to its UTC timestamp
function istToUTC(year, month, day) {
    return Date.UTC(year, month, day) - (5 * 60 + 30) * 60000;
}

function updateCountdown() {
    const now = getISTDate();

    let targetYear = now.year;

    let target = istToUTC(
        targetYear,
        birthdayMonth,
        birthdayDay
    );

    const current = istToUTC(
        now.year,
        now.month - 1,
        now.day
    ) + now.hour * 3600000
      + now.minute * 60000
      + now.second * 1000;

    // If this year's birthday has passed, target next year
    if (target <= current) {
        targetYear++;

        target = istToUTC(
            targetYear,
            birthdayMonth,
            birthdayDay
        );
    }

    const difference = Math.max(0, target - current);

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    elements.days.textContent = String(days).padStart(3, "0");
    elements.hours.textContent = String(hours).padStart(2, "0");
    elements.minutes.textContent = String(minutes).padStart(2, "0");
    elements.seconds.textContent = String(seconds).padStart(2, "0");

    // Birthday screen: January 4 in IST
    const isBirthday =
        now.month === 1 &&
        now.day === birthdayDay;

    elements.birthdayMessage.classList.toggle(
        "hidden",
        !isBirthday
    );
}

// Update immediately, then every second
updateCountdown();
setInterval(updateCountdown, 1000);
