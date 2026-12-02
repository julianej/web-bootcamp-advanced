// You need to implement a custom NestJS pipe called ParseDatePipe 
// and integrate it into your existing GET /threads endpoint.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable, } from '@nestjs/common';
let ParseDatePipe = class ParseDatePipe {
    transform(value) {
        // since is optional
        if (value === undefined) {
            return undefined;
        }
        // Accept only YYYY-MM-DD
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            throw new BadRequestException('Validation failed (date is expected)');
        }
        const date = new Date(`${value}T00:00:00.000Z`);
        // Reject impossible calendar dates, e.g. 2026-02-30
        if (Number.isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== value) {
            // Invalid dates must throw BadRequestException (400).  
            throw new BadRequestException('Validation failed (date is expected)');
        }
        return date;
    }
};
ParseDatePipe = __decorate([
    Injectable()
], ParseDatePipe);
export { ParseDatePipe };
//# sourceMappingURL=parse-date.pipe.js.map