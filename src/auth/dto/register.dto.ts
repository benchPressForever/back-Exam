import { Transform } from "class-transformer"
import { IsEmail, IsEnum, IsNumber, IsString, MinLength } from "class-validator"
import { Gender } from "prisma/generated/prisma"


export class RegisterDto{

    @IsEmail()
    email: string
    
    @MinLength(6, {
        message: 'Password must be at least 6 characters long'
    })
    @IsString()
    password: string


    @MinLength(2, {
        message: 'Name must be at least 2 characters long'
    })
    @IsString()
    name: string

		@IsNumber()
		age: number


    @IsEnum(Gender)
		@Transform(({ value }) => ('' + value).toLowerCase())
		gender?: Gender

}