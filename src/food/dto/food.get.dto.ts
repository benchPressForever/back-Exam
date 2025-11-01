import { IsString, IsNumber, Min, Max, MinLength, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class GetFoodsQueryDto {
  @IsString({ message: 'Название должно быть строкой' })
  name: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'Page должен быть числом' })
  @Min(1, { message: 'Page не может быть меньше 1' })
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'Limit должен быть числом' })
  @Min(1, { message: 'Limit не может быть меньше 1' })
  @Max(100, { message: 'Limit не может быть больше 100' })
  limit: number = 10;
}