import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-venue-block',
  imports: [],
  templateUrl: './venue-block.html',
  styleUrl: './venue-block.css',
})
export class VenueBlock {

  @Input() start!: string;
  @Input() end!: string;

  @Input() top!: number;      // 👈 ACCEPT FROM PARENT
  @Input() height!: number;   // 👈 ACCEPT FROM PARENT

  @Input() slotHeight = 24;
}
