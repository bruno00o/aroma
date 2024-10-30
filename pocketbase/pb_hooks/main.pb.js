// on startup
onAfterBootstrap(() => {
    const ICAL = require(`${__hooks}/ical-bundle.js`);
    const convertIcalToEvents = require(`${__hooks}/utils.js`).convertIcalToEvents;

    // get all the calendars
    const result = arrayOf(new DynamicModel({
        "id": "",
        "name": "",
        "url": "",
    }))

    try {
        $app.dao().db()
            .select("id", "name", "url")
            .from("calendars")
            .where($dbx.not($dbx.exp("apprentice = true")))
            .all(result);

        // process each calendar
        for (const calendar of result) {
            const res = $http.send({
                "method": "GET",
                "url": calendar.url,
            });

            const data = res.raw;
            const jcal = convertIcalToEvents(data, ICAL);

            // save the events to the database
            const record = $app.dao().findRecordById("calendars", calendar.id);
            const form = new RecordUpsertForm($app, record);

            form.loadData({
                "events": jcal
            })

            form.submit();
        }
    } catch (e) {
        console.error(e)
    }
})

// every 3 hours
cronAdd("processCalendars", "0 */3 * * *", () => {
    const ICAL = require(`${__hooks}/ical-bundle.js`);
    const convertIcalToEvents = require(`${__hooks}/utils.js`).convertIcalToEvents;

    // get all the calendars
    const result = arrayOf(new DynamicModel({
        "id": "",
        "name": "",
        "url": "",
    }))

    try {
        $app.dao().db()
            .select("id", "name", "url")
            .from("calendars")
            .where($dbx.not($dbx.exp("apprentice = true")))
            .all(result);

        // process each calendar
        for (const calendar of result) {
            const res = $http.send({
                "method": "GET",
                "url": calendar.url,
            });

            const data = res.raw;
            const jcal = convertIcalToEvents(data, ICAL);

            // save the events to the database
            const record = $app.dao().findRecordById("calendars", calendar.id);
            const form = new RecordUpsertForm($app, record);

            form.loadData({
                "events": jcal
            })

            form.submit();
        }
    } catch (e) {
        console.error(e)
    }
})

// when a calendar is created
onRecordAfterCreateRequest((e) => {
    const ICAL = require(`${__hooks}/ical-bundle.js`);
    const convertIcalToEvents = require(`${__hooks}/utils.js`).convertIcalToEvents;

    const url = e.record.get("url");

    const res = $http.send({
        "method": "GET",
        "url": url,
    });

    const data = res.raw;
    const jcal = convertIcalToEvents(data, ICAL);

    const form = new RecordUpsertForm($app, e.record);

    form.loadData({
        "events": jcal
    })

    form.submit();
}, "calendars")

// when a calendar is created
onRecordAfterUpdateRequest((e) => {
    const ICAL = require(`${__hooks}/ical-bundle.js`);
    const convertIcalToEvents = require(`${__hooks}/utils.js`).convertIcalToEvents;

    const url = e.record.get("url");

    const res = $http.send({
        "method": "GET",
        "url": url,
    });

    const data = res.raw;
    const jcal = convertIcalToEvents(data, ICAL);

    const form = new RecordUpsertForm($app, e.record);

    form.loadData({
        "events": jcal
    })

    form.submit();
}, "calendars")