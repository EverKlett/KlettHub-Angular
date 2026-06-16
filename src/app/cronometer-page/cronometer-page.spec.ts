import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CronometerPage } from './cronometer-page';

describe('CronometerPage', () => {
  let component: CronometerPage;
  let fixture: ComponentFixture<CronometerPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CronometerPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CronometerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
