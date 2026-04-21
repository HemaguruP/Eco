import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogCommute } from './log-commute';

describe('LogCommute', () => {
  let component: LogCommute;
  let fixture: ComponentFixture<LogCommute>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogCommute]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogCommute);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
