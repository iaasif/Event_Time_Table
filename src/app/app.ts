import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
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
        { label: "Friday", date: "2024-12-05" }
      ]
    },
    {
      days: [
        { label: "Monday", date: "2024-12-08" },
        { label: "Tuesday", date: "2024-12-09" },
        { label: "Wednesday", date: "2024-12-10" },
        { label: "Thursday", date: "2024-12-11" },
        { label: "Friday", date: "2024-12-12" }
      ]
    },
    {
      days: [
        { label: "Monday", date: "2024-12-15" },
        { label: "Tuesday", date: "2024-12-16" },
        { label: "Wednesday", date: "2024-12-17" },
        { label: "Thursday", date: "2024-12-18" },
        { label: "Friday", date: "2024-12-19" }
      ]
    }
  ];

  venues = ["Venue1", "Venue2", "Venue3", "Venue4"];

  // Generate 96 × 15-minute slots from 00:00 to 23:59
  timeSlots = Array.from({ length: 96 }, (_, i) => {
    const h = Math.floor(i / 4).toString().padStart(2, "0");
    const m = (i % 4 * 15).toString().padStart(2, "0");
    return `${h}:${m}`;
  });

}


interface CalendarDay {
  date: number;
}