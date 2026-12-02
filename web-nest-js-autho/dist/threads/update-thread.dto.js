import { PartialType } from '@nestjs/mapped-types';
import { CreateThreadDto } from './create-thread.dto.js';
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
export class UpdateThreadDto extends PartialType(CreateThreadDto, { skipNullProperties: false }) {
}
//# sourceMappingURL=update-thread.dto.js.map