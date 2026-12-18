import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { JTransferListComponent } from './transfer-list.component';

@Component({
  imports: [JTransferListComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<j-transfer-list [filter]="true" [source]="source" [target]="target" />`,
})
class TransferListHostComponent {
  source = [
    { label: 'Locked', value: 'locked', disabled: true },
    { label: 'Users', value: 'users' },
  ];
  target = [{ label: 'Admins', value: 'admins' }];
}

describe('JTransferListComponent', () => {
  let fixture: ComponentFixture<TransferListHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransferListHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(TransferListHostComponent);
    fixture.detectChanges();
  });

  it('updates filters from typed input events without template casts', () => {
    const inputs = fixture.debugElement.queryAll(By.css('input'));
    const sourceInput = inputs[0].nativeElement as HTMLInputElement;
    const targetInput = inputs[1].nativeElement as HTMLInputElement;
    sourceInput.value = 'user';
    sourceInput.dispatchEvent(new Event('input'));
    targetInput.value = 'order';
    targetInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const component = fixture.debugElement.query(By.directive(JTransferListComponent))
      .componentInstance as JTransferListComponent;
    expect(component.sourceFilter()).toBe('user');
    expect(component.targetFilter()).toBe('order');
  });

  it('renders disabled options as unavailable and excludes them from move-all', () => {
    const component = fixture.debugElement.query(By.directive(JTransferListComponent))
      .componentInstance as JTransferListComponent;
    const sourceOptions = fixture.debugElement.queryAll(
      By.css('[data-jc-section="source"] [role="option"]'),
    );

    expect((sourceOptions[0]?.nativeElement as HTMLButtonElement).disabled).toBe(true);
    expect(
      (sourceOptions[0]?.nativeElement as HTMLButtonElement).getAttribute('aria-disabled'),
    ).toBe('true');

    component.moveAllToTarget();
    fixture.detectChanges();
    expect(component.source()).toEqual([fixture.componentInstance.source[0]]);
    expect(component.target()).toEqual([
      fixture.componentInstance.target[0],
      fixture.componentInstance.source[1],
    ]);
  });

  it('does not lose a disabled item when stale selected state requests a transfer', () => {
    const component = fixture.debugElement.query(By.directive(JTransferListComponent))
      .componentInstance as JTransferListComponent;
    component.sourceSelected.set(['locked']);

    component.moveSelectedToTarget();
    fixture.detectChanges();

    expect(component.source()).toEqual(fixture.componentInstance.source);
    expect(component.target()).toEqual(fixture.componentInstance.target);
  });
});
