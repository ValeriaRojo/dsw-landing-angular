import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilScreen } from './perfil-screen';

describe('PerfilScreen', () => {
  let component: PerfilScreen;
  let fixture: ComponentFixture<PerfilScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfilScreen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfilScreen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display user profile information', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Juan Carlos Rodríguez');
    expect(compiled.textContent).toContain('juan.rodriguez@email.com');
  });

  it('should have correct profile data', () => {
    expect(component.perfil.nombre).toBe('Juan Carlos Rodríguez');
    expect(component.perfil.email).toBe('juan.rodriguez@email.com');
    expect(component.perfil.telefono).toBe('+34 123 456 789');
    expect(component.perfil.direccion).toContain('Madrid');
  });
});
