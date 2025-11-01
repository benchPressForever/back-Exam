import { Type } from "class-transformer";
import { IsArray, IsDate, IsInt, IsNumber, IsOptional, IsString, Min, ValidateNested } from "class-validator";
import { CreateMealFoodDto, MealFoodDto } from "src/meal-food/dto/meal-food.create.dto";

export class CreateMealDto {
  @IsString({ message: 'Meal name must be a string' })
  name: string;

  @IsDate({ message: 'Consumed at must be a valid date' })
  @Type(() => Date)
  timeMeal: Date;

  @IsOptional()
  @IsString({ message: 'Notes must be a string' })
  notes: string;

}





