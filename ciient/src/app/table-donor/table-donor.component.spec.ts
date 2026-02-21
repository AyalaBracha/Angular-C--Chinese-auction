import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableDonorComponent } from './table-donor.component';

describe('TableDonorComponent', () => {
  let component: TableDonorComponent;
  let fixture: ComponentFixture<TableDonorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableDonorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableDonorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
