import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTableGiftComponent } from './add-table-gift.component';

describe('AddTableGiftComponent', () => {
  let component: AddTableGiftComponent;
  let fixture: ComponentFixture<AddTableGiftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTableGiftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTableGiftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
