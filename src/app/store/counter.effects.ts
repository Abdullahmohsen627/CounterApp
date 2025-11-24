import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap, withLatestFrom } from 'rxjs';
import { increment } from './counter.actions';
import { Store } from '@ngrx/store';
import { counterselector } from './counter.selectors';

@Injectable({
  providedIn: 'root',
})
export class CounterEffects {
  constructor(private actions: Actions,private store:Store<{counter:number}>) {}
  saveCount = createEffect(
    () =>
      this.actions.pipe(
        ofType(increment, '[Counter] Decrement'),
        withLatestFrom(this.store.select(counterselector)),
        tap(([action,counter]) => {
          console.log('Saving count to remote server:', counter);
          // Here you would typically make an HTTP request to save the count
          localStorage.setItem('COUNT', counter.toString());
        })
      ),
    { dispatch: false }
  );
}
