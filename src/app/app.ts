import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Venue {
  id: string;
  name: string;
}

interface EventItem {
  id: number;
  title: string;
  venueId: string;
  start: string;        // "HH:MM"
  end: string;          // "HH:MM"
}

const SLOT_MINUTES = 15;
const SLOT_HEIGHT_PX = 24;          // height of one 15-min block (you can tweak)
const DAY_START = 0;                // 00:00
const DAY_END = 23 * 60 + 45;       // 23:45 (last visible slot)


@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  readonly slotMinutes = SLOT_MINUTES;
  readonly slotHeightPx = SLOT_HEIGHT_PX;


  title = 'Event Timetable';

  // ------- DAYS (horizontal strip) -------
  days = this.buildDays();
  selectedDayIndex = 0;

  // ------- VENUES -------
  venues: Venue[] = [
    { id: 'venue1', name: 'Venue 1' },
    { id: 'venue2', name: 'Venue 2' },
    { id: 'venue3', name: 'Venue 3' },
  ];

  // ------- EVENTS (dummy data for now) -------
  eventsByDay: Record<number, EventItem[]> = {
    0: [
      {
        id: 1,
        title: 'Event 1',
        venueId: 'venue1',
        start: '09:00',
        end: '09:30'
      },
      {
        id: 2,
        title: 'Event 2',
        venueId: 'venue2',
        start: '10:00',
        end: '10:30'
      }
    ],

    1: [
      {
        id: 3,
        title: 'Tuesday Event A',
        venueId: 'venue2',
        start: '09:15',
        end: '10:00'
      }
    ],

    2: [
      {
        id: 4,
        title: 'Wednesday Event Z',
        venueId: 'venue3',
        start: '09:45',
        end: '11:00'
      }
    ],

    3: [],
    4: [],
    5: [],
    6: []
  };

  // ------- TIME SLOTS -------
  timeSlots: string[] = this.buildTimeSlots();
  totalHeightPx =
    (this.timeSlots.length - 1) * this.slotHeightPx;

  // ---------- HELPERS ----------

  private buildDays(totalDays = 14) {
    const result: { label: string; dateLabel: string; iso: string }[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < totalDays; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);

      const label = d.toLocaleDateString('en-US', {
        weekday: 'short',
      });

      const dateLabel = d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });

      const iso = d.toISOString().slice(0, 10); // YYYY-MM-DD

      result.push({ label, dateLabel, iso });
    }

    return result;
  }

  private buildTimeSlots(): string[] {
    const slots: string[] = [];
    for (let m = DAY_START; m <= DAY_END; m += SLOT_MINUTES) {
      const hh = Math.floor(m / 60).toString().padStart(2, '0');
      const mm = (m % 60).toString().padStart(2, '0');
      slots.push(`${hh}:${mm}`);
    }
    return slots;
  }

  private toMinutes(time: string): number {
    const [hh, mm] = time.split(':').map(Number);
    return hh * 60 + mm;
  }

  getEventsForVenue(venueId: string): EventItem[] {
    const events = this.eventsByDay[this.selectedDayIndex] || [];
    return events.filter(e => e.venueId === venueId);
  }


  getEventStyle(event: EventItem) {
    const startMins = this.toMinutes(event.start);
    const endMins = this.toMinutes(event.end);

    const offsetSlots = (startMins - DAY_START) / this.slotMinutes;
    const durationSlots = (endMins - startMins) / this.slotMinutes;

    const top = offsetSlots * this.slotHeightPx;
    const height = durationSlots * this.slotHeightPx;

    return {
      top: `${top}px`,
      height: `${height}px`,
    };
  }
  get currentDayEvents(): EventItem[] {
    return this.eventsByDay[this.selectedDayIndex] || [];
  }


}
