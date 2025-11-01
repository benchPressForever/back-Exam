import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { activityMultipliers, CreateGoalDto, goalConfig } from './dto/goal.create.dto'
import { Gender } from "prisma/generated/prisma"
import { UpdateGoalDto } from './dto/goal.update.dto'

@Injectable()
export class GoalService {

	constructor(private prisma: PrismaService){};

	async create(userId: string, dto: CreateGoalDto){
		
		const calculateKBJU = this.calculateBJU(dto);

		return (await this.prisma.goal.create({
			data:{
				...calculateKBJU,
				user: {
					connect: {
						id: userId
					}
				}
			},
			omit:{
				userId:true
			}
		}));
	}
	
	async delete(userId: string){
		 const goal = await this.get(userId);

		 await this.prisma.goal.delete({
			 where:{
				 userId
			 }
		 });
	}
	
	async get(userId: string){
		const goal = await this.prisma.goal.findUnique({
			where:{
				userId
			},
			omit:{
				userId:true
			}
		})
		
		if(!goal){throw new NotFoundException("У данного пользователя нет целей!");}

		return goal;
	}

	async recalculate(userId: string, dto: CreateGoalDto){

		const goal = await this.get(userId);

		const calculateKBJU = this.calculateBJU(dto);

		return (await this.prisma.goal.update({
			where: {
				userId: userId
			},
			data: {
				...calculateKBJU
			},
			omit:{
				userId:true
			}
		}));
	}

	async update(userId: string, dto: UpdateGoalDto){

		const goal = await this.get(userId);

		return (await this.prisma.goal.update({
			where: {
				userId: userId
			},
			data: {
				...dto
			},
			omit:{
				userId:true
			}
		}));
	}

	 calculateBJU(dto: CreateGoalDto){
		// Расчет BMR по Миффлину-Сан Жеора
		const BMR: number = (10 * dto.weight) + (6.25 * dto.height) - (5 * dto.age) + (dto.gender == Gender.male ? 5 : -161);

		// Расчет калорий с учетом активности
		let calories: number = BMR * activityMultipliers[dto.typeActivity];

		// Корректировка калорий под цель
		const goal = goalConfig[dto.typeGoal];
		calories = calories * goal.calorieAdjustment;

		// Расчет БЖУ в граммах
		const protein = dto.weight * goal.proteinMultiplier;
		const fat = (calories * goal.fatRatio) / 9;     // 1г жира = 9 ккал
		const carbs = (calories * goal.carbRatio) / 4;  // 1г углеводов = 4 ккал

		return {
			typeGoal: dto.typeGoal,
			typeActivity: dto.typeActivity,
			mealsCount: dto.mealsCount,
			calories: Math.round(calories),
			protein: Math.round(protein),
			fat: Math.round(fat),
			carbs: Math.round(carbs)
		};
	}


}
