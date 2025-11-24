import { createAction, props } from '@ngrx/store';

export const increment = createAction(
  '[Counter] Increment',
  props<{ value: number }>()
);
export const decrement = createAction(
  '[Counter] Decrement',
  props<{ value: number }>()
);

// import { Action } from "@ngrx/store";

// export class increment implements Action {
//   readonly type = '[Counter] Increment';
//   constructor(public value: number) {}
// }
// export class decrement implements Action {
//   readonly type = '[Counter] Decrement';
//   constructor(public value: number) {}
// }
