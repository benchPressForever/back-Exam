import { IsNumber, IsString, MinLength } from "class-validator";


export class CreateFoodDto{

    @MinLength(2, {
            message: 'Name must be at least 2 characters long'
    })
    @IsString()
    name : string

    @IsNumber()
    caloriesPer100: number

    @IsNumber()
    proteinPer100: number

    @IsNumber()
    fatPer100: number

    @IsNumber()
    carbsPer100: number
}