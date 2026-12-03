/**
 * Sync schedule helpers for API-backed data sources.
 *
 * A data source's authoritative schedule lives in the `dra_data_sources`
 * columns `sync_schedule`, `sync_schedule_time`, `sync_enabled` and
 * `next_scheduled_sync` (read by `SchedulerService` and the data source page),
 * not in `connection_details.api_connection_details.api_config`.
 *
 * Both the data source schedule modal and the connect wizards must compute
 * `next_scheduled_sync` the same way so a schedule saved at connect time is
 * picked up by the scheduler immediately.
 */
export type SyncSchedule = 'hourly' | 'daily' | 'weekly' | 'monthly' | 'manual';

/**
 * Calculate the next run time for a schedule.
 *
 * `scheduleTime` is an "HH:MM" string (as sent by the schedule modal), or null
 * to run at midnight for daily/weekly/monthly. Returns `null` for a manual
 * schedule, which must never be queued.
 */
export function computeNextScheduledSync(
    schedule: string,
    scheduleTime: string | null = null
): Date | null {
    if (!schedule || schedule === 'manual') {
        return null;
    }

    const now = new Date();
    const timeOfDay = parseScheduleTime(scheduleTime);

    const withTimeOfDay = (target: Date): Date => {
        if (timeOfDay) {
            target.setHours(timeOfDay.hours, timeOfDay.minutes, 0, 0);
        } else {
            target.setHours(0, 0, 0, 0);
        }
        return target;
    };

    switch (schedule) {
        case 'hourly':
            return new Date(now.getTime() + 60 * 60 * 1000);

        case 'daily': {
            const nextRun = new Date(now);
            nextRun.setDate(nextRun.getDate() + 1);
            return withTimeOfDay(nextRun);
        }

        case 'weekly': {
            const nextRun = new Date(now);
            nextRun.setDate(nextRun.getDate() + 7);
            return withTimeOfDay(nextRun);
        }

        case 'monthly': {
            const nextRun = new Date(now);
            nextRun.setMonth(nextRun.getMonth() + 1);
            return withTimeOfDay(nextRun);
        }

        default: {
            const nextRun = new Date(now);
            nextRun.setDate(nextRun.getDate() + 1);
            nextRun.setHours(0, 0, 0, 0);
            return nextRun;
        }
    }
}

function parseScheduleTime(scheduleTime: string | null): { hours: number; minutes: number } | null {
    if (!scheduleTime) {
        return null;
    }

    const match = String(scheduleTime).match(/^(\d{1,2}):(\d{2})/);
    if (!match) {
        return null;
    }

    const hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
        return { hours, minutes };
    }

    return null;
}
