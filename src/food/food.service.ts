import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateFoodDto} from './dto/food.create.dto';
import { PrismaService } from 'src/prisma.service';
import { UpdateFoodDto } from './dto/food.update.dto copy';
import { MealFoodModule } from 'src/meal-food/meal-food.module';
import { MealFoodService } from 'src/meal-food/meal-food.service';
import { MealService } from 'src/meal/meal.service';

@Injectable()
export class FoodService {

  constructor(
    private prisma: PrismaService,
    private mealFoodService : MealFoodService,
    private mealService : MealService
  ) {}

  async create(dto: CreateFoodDto) {

    await this.checkExistName(dto.name)

    return this.prisma.food.create({data:dto})
  }


  async searchByName(name: string,page: number, limit: number) {

    if (!name || name.trim() === '') {
        return [];
    }

    const skip = (page - 1) * limit;

    return  await this.prisma.food.findMany({
      where:{
         name: {
          contains: name,
          mode: 'insensitive'
        }
      },
      skip,
      take: limit,
      orderBy: { name: 'asc' }
    });
  }


  async getById(id:string){

    const food = await this.prisma.food.findUnique({
      where:{
        id
      },
      include:{
        mealFoods : true
      }
    })

    if(!food){
      throw new NotFoundException("Ошибка! Продукт с id : " + id + " не найден")
    }

    return food
  }

  

  async update(id: string, dto: UpdateFoodDto) {
    
    await this.getById(id)

    if(dto.name){
      await this.checkExistName(dto.name)
    }

    const updatedFood = await this.prisma.food.update({
			where: {
				id
			},
			data: dto
		})

    return updatedFood

  }

  async delete(id: string) {

    const {mealFoods} = await this.getById(id)

    const deleted = await this.prisma.food.delete({
			where: {
				id
			}
		})


    return deleted
  }


  private async checkExistName(name : string){
      const oldFood = await this.prisma.food.findUnique({
        where:{
          name
        }
      });
    
      if (oldFood) throw new BadRequestException('Ошибка! Название для продукта уже занято! Выберите другое')

      return oldFood
  }

    public async createMany(foods: CreateFoodDto[]) {
        try {
          const createdFoods = await this.prisma.food.createMany({
            data: foods,
            skipDuplicates: true, // Пропускать дубликаты если нужно
          });
          
          // Если нужно вернуть созданные записи с ID
          return await this.prisma.food.findMany({
            where: {
              name: {
                in: foods.map(food => food.name)
              }
            }
          });
        } catch (error) {
          throw new BadRequestException('Ошибка при создании продуктов');
        }
    }
}
