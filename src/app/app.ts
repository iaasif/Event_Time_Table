import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VenueBlock } from './components/venue-block/venue-block';

@Component({
  selector: 'app-root',
  imports: [CommonModule, VenueBlock],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  weeks = [
    {
      days: [
        { label: "Monday", date: "2024-12-01" },
        { label: "Tuesday", date: "2024-12-02" },
        { label: "Wednesday", date: "2024-12-03" },
        { label: "Thursday", date: "2024-12-04" },
        { label: "Friday", date: "2024-12-05" },
        { label: "Saturday", date: "2024-12-06" },
        { label: "Sunday", date: "2024-12-07" }
      ]
    },
    {
      days: [
        { label: "Monday", date: "2024-12-08" },
        { label: "Tuesday", date: "2024-12-09" },
        { label: "Wednesday", date: "2024-12-10" },
        { label: "Thursday", date: "2024-12-11" },
        { label: "Friday", date: "2024-12-12" },
        { label: "Saturday", date: "2024-12-13" },
        { label: "Sunday", date: "2024-12-14" }
      ]
    },
    {
      days: [
        { label: "Monday", date: "2024-12-15" },
        { label: "Tuesday", date: "2024-12-16" },
        { label: "Wednesday", date: "2024-12-17" },
        { label: "Thursday", date: "2024-12-18" },
        { label: "Friday", date: "2024-12-19" },
        { label: "Saturday", date: "2024-12-20" },
        { label: "Sunday", date: "2024-12-21" }
      ]
    }
  ];

  // ⚠️ Minimum 10 venues
  venues = [
    "Venue 1", "Venue 2", "Venue 3", "Venue 4", "Venue 5",
    "Venue 6", "Venue 7", "Venue 8", "Venue 9", "Venue 10"
  ];
  // Generate time slots 00:00 → 23:59 (15 min)
  timeSlots = Array.from({ length: 96 }, (_, i) => {
    const h = Math.floor(i / 4).toString().padStart(2, "0");
    const m = (i % 4 * 15).toString().padStart(2, "0");
    return `${h}:${m}`;
  });


  selectedDay: string = this.weeks[0].days[0].date;



  selectDay(day: any) {
    this.selectedDay = day.date;
    this.loadEvents(this.selectedDay);
  }




  // Loaded events for selected day
  eventsForSelectedDay: any[] = [];

  slotHeight = 24; // 15min = 24px

  constructor() {
    this.initDemoData();
    this.loadEvents(this.selectedDay);
  }

  // ---- DEMO DATA ----
  initDemoData() {
    if (!localStorage.getItem("2024-12-01")) {
      localStorage.setItem("2024-12-01", JSON.stringify([
        { venueIndex: 1, start: "09:00", end: "09:30" },
        { venueIndex: 2, start: "10:00", end: "10:30" },
        { venueIndex: 3, start: "09:45", end: "11:00" },
        { venueIndex: 1, start: "01:00", end: "02:00" }, // 1 AM - 2 AM
        { venueIndex: 4, start: "03:00", end: "05:00" }  // 3 AM - 5 AM
      ]));
    }

    // --- Tuesday 2024-12-02 ---
    if (!localStorage.getItem("2024-12-02")) {
      localStorage.setItem("2024-12-02", JSON.stringify([
        { venueIndex: 2, start: "02:00", end: "04:00" }, // 2 AM - 4 AM
        { venueIndex: 4, start: "01:00", end: "01:30" }  // 1 AM - 1:30 AM
      ]));
    }
  }

  // ---- LOAD EVENTS FOR SELECTED DATE ----
  loadEvents(date: string) {
    const data = localStorage.getItem(date);
    this.eventsForSelectedDay = data ? JSON.parse(data) : [];
  }


  // Convert HH:mm → minutes
  toMinutes(t: string) {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  }

  // Position calculation
  calcTop(start: string) {
    const minutes = this.toMinutes(start);
    return (minutes / 15) * this.slotHeight;
  }

  calcHeight(start: string, end: string) {
    const diff = this.toMinutes(end) - this.toMinutes(start);
    return (diff / 15) * this.slotHeight;
  }
}

