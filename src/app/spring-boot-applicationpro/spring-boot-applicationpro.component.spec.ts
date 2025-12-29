import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpringBootApplicationproComponent } from './spring-boot-applicationpro.component';

describe('SpringBootApplicationproComponent', () => {
  let component: SpringBootApplicationproComponent;
  let fixture: ComponentFixture<SpringBootApplicationproComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpringBootApplicationproComponent]
    });
    fixture = TestBed.createComponent(SpringBootApplicationproComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
