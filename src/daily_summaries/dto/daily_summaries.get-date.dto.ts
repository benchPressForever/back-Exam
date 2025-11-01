import { Transform, Type } from "class-transformer";
import { IsDate, IsISO8601, IsNumber, IsOptional, IsString } from "class-validator";


export class GetDailySummariesQueryDto {
  @IsDate({ message: 'Field Date at must be a valid date' })
  @Transform(({ value }) => {
      const date = new Date(value); 
      date.setUTCHours(0, 0, 0, 0);
      return date;
  })
  @Type(() => Date)
  date: Date; 
}