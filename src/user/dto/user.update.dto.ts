import { Transform } from "class-transformer"
import { IsEmail, IsEnum, IsNumber, IsOptional, IsString, MinLength } from "class-validator"
import { Gender } from "prisma/generated/prisma"

export class UserUpdateDto {
        @IsOptional()
        @IsEmail()
        email: string
        
        @IsOptional()
        @MinLength(6, {
            message: 'Password must be at least 6 characters long'
        })
        @IsString()
        password: string
    
    
        @IsOptional()
        @MinLength(2, {
            message: 'Name must be at least 2 characters long'
        })
        @IsString()
        name: string
    
    
        @IsOptional()
        @IsNumber()
        weight: number

				@IsOptional()
				@IsNumber()
				age: number
    
        @IsEnum(Gender)
        @IsOptional()
        @Transform(({ value }) => ('' + value).toLowerCase())
        gender?: Gender
}
