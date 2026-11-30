import { PartialType, PickType } from '@nestjs/mapped-types';
import { CreateThreadDto } from './create-thread.dto.js';

// Helper What it does: OmitType removes author
// PartialType:	Makes title and body optional

// export class UpdateThreadDto extends PartialType(
//   OmitType(CreateThreadDto, ['author'] as const),
//   { skipNullProperties: false },
// ) {}

// PATCH darf ausschließlich title und body verändern.
// export class UpdateThreadDto extends PartialType(
//     PickType(CreateThreadDto, ["title", "body"])) 
// {}

import { IsOptional, IsString, MinLength } from 'class-validator';

// OLD TEST Case: Previously, you defined the properties manually:
// export class UpdateThreadDto {
//   @IsOptional()
//   @IsString()
//   @MinLength(1)
//   title?: string;

//   @IsOptional()
//   @IsString()
//   @MinLength(1)
//   body?: string;
// }

// NEW TEST rules live in the DTOs, 
// and UpdateThreadDto stays derived from CreateThreadDto
export class UpdateThreadDto extends PartialType(
  CreateThreadDto,
  { skipNullProperties: false },
) {}