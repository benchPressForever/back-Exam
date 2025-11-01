import { Transform, Type } from "class-transformer";
import { IsDate, IsISO8601, IsOptional } from "class-validator";

export class GetMealsQueryDto {
  @IsDate({ message: 'Field Date at must be a valid date' })
  @Type(() => Date)
  @Transform(({ value }) => {
    value.setUTCHours(0, 0, 0, 0);
    return value;
  })
  date: Date; 
}