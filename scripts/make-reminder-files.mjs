// Makes reminders/HHMM.ics: one daily calendar reminder for every quarter hour.
// The website links iPhone users to these files because iPhone Safari offers "Add to Calendar"
// for a real .ics link, but not reliably for one made on the fly (and not at all in a Home Screen app).
// Times have no time zone on purpose, so 20:00 means 20:00 wherever the phone is.
// Run with: node scripts/make-reminder-files.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('reminders', { recursive: true });
for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 15) {
        const hhmm = String(h).padStart(2, '0') + String(m).padStart(2, '0');
        const ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//I Wrote Today//Daily Reminder//EN',
            'BEGIN:VEVENT',
            `UID:daily-reminder-${hhmm}@iwrotetoday`,
            'DTSTAMP:20261201T000000Z',
            `DTSTART:20261201T${hhmm}00`,
            'DURATION:PT5M',
            'RRULE:FREQ=DAILY',
            'SUMMARY:Did you write today?',
            'DESCRIPTION:Open I Wrote Today and check in: https://emmaberat.github.io/iwrotetoday/',
            'URL:https://emmaberat.github.io/iwrotetoday/',
            'BEGIN:VALARM',
            'ACTION:DISPLAY',
            'DESCRIPTION:Did you write today?',
            'TRIGGER:PT0M',
            'END:VALARM',
            'END:VEVENT',
            'END:VCALENDAR',
            ''
        ].join('\r\n');
        writeFileSync(`reminders/${hhmm}.ics`, ics);
    }
}
console.log('reminders/ is ready (96 files)');
