
// You need to implement a custom NestJS pipe called ParseDatePipe 
// and integrate it into your existing GET /threads endpoint.

import {
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class ParseDatePipe
  implements PipeTransform<string | undefined, Date | undefined>
{
  transform(value: string | undefined): Date | undefined {
    // since is optional
    if (value === undefined) {
      return undefined;
    }

    // Accept only YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      throw new BadRequestException(
        'Validation failed (date is expected)',
      );
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    // Reject impossible calendar dates, e.g. 2026-02-30
    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {

      // Invalid dates must throw BadRequestException (400).  
      throw new BadRequestException(
        'Validation failed (date is expected)',
      );
    }

    return date;
  }
}
