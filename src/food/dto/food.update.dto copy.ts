import { IsNumber, IsOptional, IsString, MinLength } from "class-validator";


export class UpdateFoodDto{

    @IsOptional()
    @MinLength(2, {
            message: 'Name must be at least 2 characters long'
    })
    @IsString()
    name : string

    @IsOptional()
    @IsNumber()
    caloriesPer100: number

    @IsOptional()
    @IsNumber()
    proteinPer100: number

    @IsOptional()
    @IsNumber()
    fatPer100: number

    @IsOptional()
    @IsNumber()
    carbsPer100: number
}