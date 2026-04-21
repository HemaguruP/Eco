import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGrpMem } from './add-grp-mem';

describe('AddGrpMem', () => {
  let component: AddGrpMem;
  let fixture: ComponentFixture<AddGrpMem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddGrpMem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddGrpMem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
