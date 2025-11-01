import {forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMealDto} from './dto/meal.create.dto';
import { PrismaService } from 'src/prisma.service';
import { UpdateMealDto} from './dto/meal.update.dto';
import { GetMealsQueryDto } from './dto/meal.get.dto';
import { DailySummariesModule } from 'src/daily_summaries/daily_summaries.module';
import { DailySummariesService } from 'src/daily_summaries/daily_summaries.service';

@Injectable()
export class MealService {
  
  constructor(
    private prisma: PrismaService,
    private dailySummariesService : DailySummariesService
  ) {}

  async create(userId: string, createMealDto: CreateMealDto) {

    //проверка существует ли daily по этой дате
    const daily = await this.dailySummariesService.getByDate(userId,{date : createMealDto.timeMeal})

    if(!daily) {throw new NotFoundException("Статистика за этот день не найдена!")}

    return (await this.prisma.meal.create({
      data: {
        name: createMealDto.name,
        timeMeal: createMealDto.timeMeal,
        notes: createMealDto.notes,
        user: {
					connect: {
						id: userId
					}
        }
      },
      omit: {
        userId: true
      }
    }));
  }



  async getById(id : string){

      const meal =  await this.prisma.meal.findUnique({
        where: {
          id
        },
        omit: {
          userId: true
        }
      })

      if(meal == null) {
        throw new NotFoundException("Ошибка! Приём пищи не найден! (id : " + id + ")" )
      }

      return meal
  }



  async delete(mealId : string, userId : string){

    const {timeMeal} = await this.getById(mealId)

    await this.prisma.meal.delete({
      where: {
          id : mealId,
          userId
      }
    })

    await this.dailySummariesService.calculatedDailyParamets(userId,timeMeal)
  }


  async deleteMealsAgoDate(date : Date){
    return await this.prisma.meal.deleteMany({
        where: {
          timeMeal: {
            lt: date,
          },
        },
    });
  }

  

  async update(userId : string,id : string,dto : UpdateMealDto){

      await this.getById(id)

      return await this.prisma.meal.update({
            where: {
              id,
              userId
            },
            data: {
              name : dto.name,
              notes: dto.notes,
              timeMeal : dto.timeMeal
            },
            omit: {
              userId: true
            }
      })
  }


    async getAllMeals(dto : GetMealsQueryDto, userId : string){

    const date = new Date(dto.date)
    const startOfDay = new Date(date.setHours(0, 0, 0, 0));
    const endOfDay = new Date(date.setHours(23, 59, 59, 999));

    return await this.prisma.meal.findMany({
      where: {
        userId,
        timeMeal: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        mealFoods: {
          include: {
            food: true,
          },
        },
      },
      omit: {
        userId: true
      }
    });

  }


  async calculateParamsMeal(mealId : string){

    await this.getById(mealId)

    const aggregates = await this.prisma.mealFood.aggregate({
      where: { mealId },
        _sum: {
          calculatedCalories: true,
          calculatedProtein: true,
          calculatedCarbs: true,
          calculatedFat: true,
        },
    });

    const updatedMeal = await this.prisma.meal.update({
      where: { id: mealId },
      data: {
				totalCalories: Number((aggregates._sum.calculatedCalories || 0).toFixed(2)),
				totalProtein: Number((aggregates._sum.calculatedProtein || 0).toFixed(2)),
				totalCarbs: Number((aggregates._sum.calculatedCarbs || 0).toFixed(2)),
				totalFat: Number((aggregates._sum.calculatedFat || 0).toFixed(2))
      },
      include: {
        mealFoods: {
          include: {
            food: true,
          },
        },
      }
    });

    await this.dailySummariesService.calculatedDailyParamets(updatedMeal.userId,updatedMeal.timeMeal)
    
    const { userId, ...mealWithoutUserId } = updatedMeal;
    return mealWithoutUserId;
  }


}
