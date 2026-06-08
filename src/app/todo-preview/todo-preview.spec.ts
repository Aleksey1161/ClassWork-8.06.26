import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoPreview } from './todo-preview';

describe('TodoPreview', () => {
  let component: TodoPreview;
  let fixture: ComponentFixture<TodoPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoPreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
