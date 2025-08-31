import cron from 'cron';
import https from 'https';

const job = new cron.CronJob("*/14 * * * *", function() {
    const options = {
        method: 'GET',
        headers: {
            // Secret header allows bypassing JWT
            'x-cron-job-secret': process.env.CRON_SECRET
        }
    };

    https.get(process.env.API_URL, options, (res) => {
        if (res.statusCode === 200) {
            console.log('Cron job executed successfully');
        } else {
            console.error(`Cron job failed with status code: ${res.statusCode}`);
        }

        // Consume response to avoid memory leaks
        res.on('data', () => {});
        res.on('end', () => {});
    }).on('error', (e) => {
        console.error(`Cron job error: ${e.message}`);
    });
});

export default job;
