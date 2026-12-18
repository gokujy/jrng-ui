import { Component, ChangeDetectionStrategy } from '@angular/core';
import { JLoaderComponent } from 'jrng-ui/loader';

@Component({
  selector: 'app-loader-types-demo',
  imports: [JLoaderComponent],
  templateUrl: './loader-types-demo.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './loader-types-demo.component.scss',
})
export class LoaderTypesDemoComponent {}
