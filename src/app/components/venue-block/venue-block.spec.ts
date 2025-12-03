import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VenueBlock } from './venue-block';

describe('VenueBlock', () => {
  let component: VenueBlock;
  let fixture: ComponentFixture<VenueBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VenueBlock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VenueBlock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
