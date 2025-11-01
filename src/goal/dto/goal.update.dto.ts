import { IsEnum, IsNumber, IsOptional } from 'class-validator'
import { $Enums, TypeGoal } from 'prisma/generated/prisma'
import { TypeActivity } from "prisma/generated/prisma"
import { Transform } from 'class-transformer'


export class UpdateGoalDto{
	@IsOptional()
	@IsNumber()
	calories: number

	@IsOptional()
	@IsNumber()
	fat: number

	@IsOptional()
	@IsNumber()
	carbs: number

	@IsOptional()
	@IsNumber()
	protein: number

	@IsOptional()
	@IsNumber()
	mealsCount: number

	@IsOptional()
	@IsEnum(TypeGoal)
	@Transform(({ value }) => ('' + value).toLowerCase())
	typeGoal: TypeGoal

	@IsOptional()
	@IsEnum(TypeActivity)
	@Transform(({ value }) => ('' + value).toLowerCase())
	typeActivity: TypeActivity


}

