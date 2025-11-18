import cron from 'node-cron';

import { RemindService } from '../services/remind.service.js';

const remindService = new RemindService();

export function scheduleJobs() {
  cron.schedule('0 * * * *', async () => {
    await remindService.dispatchDueReminders();
  });
}

