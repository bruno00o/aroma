module.exports = {
    convertIcalToEvents: (ical, ICAL) => {
        const jcal = ICAL.parse(ical);
        const events = jcal[2].sort((a, b) => {
            const dateA = new Date(a[1][1][3]);
            const dateB = new Date(b[1][1][3]);
            return dateA - dateB;
        });
        jcal[2] = events;
        return jcal;
    }
}