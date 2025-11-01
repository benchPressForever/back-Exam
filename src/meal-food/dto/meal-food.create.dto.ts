import { IsNumber, IsOptional, IsString, Min } from "class-validator";


export class MealFoodDto {
  @IsString()
  foodId: string;

  @IsNumber({}, { message: 'Serving size must be a number' })
  @Min(0.1, { message: 'Serving size must be at least 0.1 grams' })
  servingSize: number;
}



export class CreateMealFoodDto  extends MealFoodDto{
  @IsString()
  mealId: string;
}



