import {
	IsEnum,
	IsNumber
} from 'class-validator'
import { $Enums, TypeGoal } from 'prisma/generated/prisma'
import { TypeActivity } from "prisma/generated/prisma"
import { Transform } from 'class-transformer'
import Gender = $Enums.Gender


export class CreateGoalDto{
	@IsNumber()
	height: number

	@IsNumber()
	weight: number

	@IsNumber()
	age: number

	@IsNumber()
	mealsCount: number

	@IsEnum(TypeGoal)
	typeGoal: TypeGoal

	@IsEnum(TypeActivity)
	typeActivity: TypeActivity

	@IsEnum(Gender)
	@Transform(({ value }) => ('' + value).toLowerCase())
	gender: Gender

}

export const activityMultipliers = {
	[TypeActivity.sedentary]: 1.2,
	[TypeActivity.light]: 1.375,
	[TypeActivity.moderate]: 1.55,
	[TypeActivity.active]: 1.725,
	[TypeActivity.veryActive]: 1.9
};

export const goalConfig = {
	[TypeGoal.weightLoss]: {
		proteinMultiplier: 1.6,
		fatRatio: 0.25,
		carbRatio: 0.35,
		calorieAdjustment: 0.85 // дефицит 15%
	},
	[TypeGoal.weightGain]: {
		proteinMultiplier: 1.8,
		fatRatio: 0.25,
		carbRatio: 0.45,
		calorieAdjustment: 1.15 // профицит 15%
	},
	[TypeGoal.weightSupport]: {
		proteinMultiplier: 1.2,
		fatRatio: 0.25,
		carbRatio: 0.45,
		calorieAdjustment: 1.0 // поддержание
	}
};


