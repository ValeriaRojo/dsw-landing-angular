import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentationScreen } from './documentation-screen';

describe('DocumentationScreen', () => {
  let component: DocumentationScreen;
  let fixture: ComponentFixture<DocumentationScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentationScreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentationScreen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
