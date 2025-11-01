import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateDailySummaries } from './dto/daily_summaries.create.dto';
import { UpdateDailySummaries } from './dto/daily_summaries.update.dto';
import { GetDailySummariesQueryDto } from './dto/daily_summaries.get-date.dto';
import { DailySummaries } from 'prisma/generated/prisma';
import { MealService } from 'src/meal/meal.service';

@Injectable()
export class DailySummariesService {

    constructor(private prisma: PrismaService) {}


    async getByDate(userId : string,dto : GetDailySummariesQueryDto){

        const normalizedDate = this.normalizeDate(dto.date)

        return await this.prisma.dailySummaries.findUnique({
            where:{
                userId_date:{
                    date : normalizedDate,
                    userId
                }
            },
            omit: {
                userId : true
            }
        })
    }

		async getAll(userId : string){
				return await this.prisma.dailySummaries.findMany({
					where:{
						userId :userId
					},
					omit: {
						userId : true
					}
				})
		}


    async create(userId : string, dto : CreateDailySummaries){

        const normalizedDate = this.normalizeDate(dto.date)

        const daily =  await this.getByDate(userId,{date: normalizedDate})

        if(daily){
            throw new ConflictException(
                "Ошибка! Статистика за этот день уже создана! { date : " 
                + normalizedDate.toISOString().split('T')[0] + " }"
            )
        }

        return await this.prisma.dailySummaries.create({
            data:{
                date: normalizedDate,
                weight: dto.weight,
                height: dto.height
                ,user: {
					connect: {
						id: userId
					}
				}
            },
            omit:{
                userId : true
            }
        })
    }

    async update(userId : string,id : string, dto: UpdateDailySummaries){

        const dailySummarie = await this.prisma.dailySummaries.findUnique({
            where:{
                id
            }
        })

        if(!dailySummarie){
            throw new NotFoundException("Ошибка! Статистика за день не найдена! id : " + id);
        }

        return await this.prisma.dailySummaries.update({
            where:{
                userId,
                id
            },
            data:{
                weight : dto.weight,
                height : dto.height
            },
            omit:{
                userId : true
            }
        })
    }


    async delete(id : string){

         const dailySummarie = await this.prisma.dailySummaries.findUnique({
            where:{
                id
            }
        })

        if(!dailySummarie){
            throw new NotFoundException("Ошибка! Статистика за день не найдена! id : " + id);
        }



        await this.prisma.dailySummaries.delete({
            where:{
                id
            }
        })

    }


    async deleteSummariesAgoDate(date : Date){
        return await this.prisma.dailySummaries.deleteMany({
            where: {
                date: {
                    lt: date,
                },
            },
        });
    }


    async calculatedDailyParamets(userId : string,date : Date){

        const daily = await this.getByDate(userId,{date : date})

        if(!daily){
            throw new NotFoundException("Статистика не найдена!")
        }

        const aggregates = await this.prisma.meal.aggregate({
            where: {
                userId,
                timeMeal: {
                gte: new Date(date.setHours(0, 0, 0, 0)),
                lte: new Date(date.setHours(23, 59, 59, 999)),
                },
            },
            _sum: {
                totalCalories: true,
                totalProtein: true,
                totalCarbs: true,
                totalFat: true,
            },
            _count: true,
        });

        return await this.prisma.dailySummaries.update({
            where:{
                id: daily.id
            },
            data:{
								dailyCalories: Number((aggregates._sum.totalCalories || 0).toFixed(2)),
								dailyProtein: Number((aggregates._sum.totalProtein || 0).toFixed(2)),
								dailyCarbs: Number((aggregates._sum.totalCarbs || 0).toFixed(2)),
								dailyFat: Number((aggregates._sum.totalFat || 0).toFixed(2)),
                mealsCount: aggregates._count,
            },
            omit:{
                userId : true
            }
        })
    }

    private normalizeDate(date: Date): Date {
        const normalized = new Date(date);
        normalized.setUTCHours(0, 0, 0, 0);
        return normalized;
    }






}
