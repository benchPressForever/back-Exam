import { ConflictException, forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateMealFoodDto } from './dto/meal-food.create.dto';
import { MealService } from 'src/meal/meal.service';
import { UpdateMealFoodDto } from './dto/meal-food.update.dto';
import { FoodService } from 'src/food/food.service';

@Injectable()
export class MealFoodService {

    constructor(
        private prisma: PrismaService,
        private mealService : MealService
    ) {}


    async create(dto : CreateMealFoodDto){

        const existing  = await this.prisma.mealFood.findUnique({
            where:{
                mealId_foodId:{
                    mealId : dto.mealId,
                    foodId : dto.foodId
                }
            }
        })

        if(existing ) {
            throw new ConflictException("Ошибка! Продукт в приём пищи уже добавлен!");
        }

        const {id} = await this.prisma.mealFood.create({
            data: {
                food: {
                    connect: {
                        id: dto.foodId
                    }
                },
                meal: {
                    connect: {
                        id: dto.mealId
                    }
                },
                servingSize: dto.servingSize
            }
        })

        return await this.calculateMealFoodNutrients(id)

    }


    async delete(id : string){

        const {mealId} = await this.getById(id)

        await this.prisma.mealFood.delete({
            where: {
                id
            }
        })

        return await this.mealService.calculateParamsMeal(mealId)
    }

    async update(dto : UpdateMealFoodDto,id : string){

        await this.getById(id)

        await this.prisma.mealFood.update({
            where: {
                id
            },
            data : {
                servingSize : dto.servingSize
            },
        })

        return await this.calculateMealFoodNutrients(id)
    }


    async getById(id : string){

        const mealFood = await this.prisma.mealFood.findUnique({
            where:{
                id
            },
            include:{
                food:true
            }
        })

        if(!mealFood){
            throw new NotFoundException("Ошибка! Продукт в приёме пищи не найден!")
        }

        return mealFood
    }

    async calculateMealFoodNutrients(id: string) {

        const {mealId,food,servingSize} = await this.getById(id)
    
        await this.prisma.mealFood.update({
            where:{
                id
            },
            data:{
            calculatedCalories: Math.round(food.caloriesPer100 * servingSize) / 100 || 0.1,
            calculatedProtein: Math.round(food.proteinPer100 * servingSize) / 100   || 0.1,
            calculatedCarbs: Math.round(food.carbsPer100 * servingSize) / 100       || 0.1,
            calculatedFat: Math.round(food.fatPer100 * servingSize) / 100           || 0.1,
            }
        });

        return await this.mealService.calculateParamsMeal(mealId)
    }



}
