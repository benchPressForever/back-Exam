import { Type } from "class-transformer";
import { IsArray, IsDate, IsInt, IsNumber, IsOptional, IsString, Min, ValidateNested } from "class-validator";
import { UpdateMealFoodDto } from "src/meal-food/dto/meal-food.update.dto";

export class UpdateMealDto {
  @IsOptional()
  @IsString({ message: 'Meal name must be a string' })
  name: string;

  @IsOptional()
  @IsDate({ message: 'Consumed at must be a valid date' })
  @Type(() => Date)
  timeMeal: Date;

  @IsOptional()
  @IsString({ message: 'Notes must be a string' })
  notes: string;
}


