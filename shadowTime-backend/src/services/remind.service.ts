type ReminderPayload = {
  userId: string;
  message: string;
  triggerAt: Date;
};

export class RemindService {
  async schedule(payload: ReminderPayload) {
    // TODO: persist reminder to Supabase / Redis
    return payload;
  }

  async dispatchDueReminders() {
    // TODO: push pending reminders via WebSocket / push service
    return [];
  }
}

