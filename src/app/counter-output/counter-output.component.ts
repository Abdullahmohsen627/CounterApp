import { Component } from '@angular/core';
import { map, Observable } from 'rxjs';

import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { counterselector } from '../store/counter.selectors';

@Component({
  selector: 'app-counter-output',
  templateUrl: './counter-output.component.html',
  styleUrls: ['./counter-output.component.css'],
  standalone: true,
  imports: [AsyncPipe],
})
export class CounterOutputComponent {
  counter$: Observable<number>;
  doubledCounter$:Observable<number>;
  constructor(private store: Store<{ counter: number }>) {
    this.counter$ = this.store.select(counterselector);
    this.doubledCounter$ = this.store
      .select(counterselector)
      .pipe(map((counter) => counter * 2));
  }
}
