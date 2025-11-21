import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'squre'
})
export class SqurePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return (value as number)*(value as number);
  }

}
