import { Transform, Type } from "class-transformer";
import { IsDate, IsNumber, IsOptional, IsString } from "class-validator";


export class CreateDailySummaries{
    
    @IsDate({ message: 'Field Date at must be a valid date' })
    @Transform(({ value }) => {
        const date = new Date(value); 
        date.setUTCHours(0, 0, 0, 0);
        return date;
    })
    date: Date;
    
    @IsNumber({}, { message: 'Weight must be a number' })
    weight: number;

    @IsNumber({}, { message: 'Height must be a number' })
    height: number;

}