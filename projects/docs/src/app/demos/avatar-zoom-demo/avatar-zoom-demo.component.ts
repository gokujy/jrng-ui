import { Component, ChangeDetectionStrategy } from '@angular/core';
import { JAvatarComponent } from 'jrng-ui/avatar';

@Component({
  selector: 'app-avatar-zoom-demo',
  imports: [JAvatarComponent],
  templateUrl: './avatar-zoom-demo.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './avatar-zoom-demo.component.scss',
})
export class AvatarZoomDemoComponent {}
