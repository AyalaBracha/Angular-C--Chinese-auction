import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableGiftComponent } from './table-gift.component';

describe('TableGiftComponent', () => {
  let component: TableGiftComponent;
  let fixture: ComponentFixture<TableGiftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableGiftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableGiftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
