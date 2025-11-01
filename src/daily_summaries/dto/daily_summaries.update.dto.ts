import { Type } from "class-transformer";
import { IsDate, IsNumber, IsOptional, IsString } from "class-validator";


export class UpdateDailySummaries{
    @IsOptional()
    @IsNumber({}, { message: 'Weight must be a number' })
    weight: number;

    @IsOptional()
    @IsNumber({}, { message: 'Height must be a number' })
    height: number;

    @IsOptional()
    @IsNumber({}, { message: 'MealsCount must be a number' })
    mealsCount: number;
    
    @IsOptional()
    @IsNumber({}, { message: 'Daily calories must be a number' })
    dailyCalories: number;
    
    @IsOptional()
    @IsNumber({}, { message: 'Daily protein must be a number' })
    dailyProtein: number;
    
    @IsOptional()
    @IsNumber({}, { message: 'Daily fat must be a number' })
    dailyFat: number;
    
    @IsOptional()
    @IsNumber({}, { message: 'Daily carbs must be a number' })
    dailyCarbs: number;
}