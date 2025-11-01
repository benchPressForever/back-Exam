import { Module } from '@nestjs/common';
import { FoodService } from './food.service';
import { FoodController } from './food.controller';
import { PrismaService } from 'src/prisma.service';
import { MealFoodModule } from 'src/meal-food/meal-food.module';
import { MealModule } from 'src/meal/meal.module';

@Module({
  imports:[MealFoodModule,MealModule],
  controllers: [FoodController],
  providers: [FoodService, PrismaService],
  exports: [FoodService]
})
export class FoodModule {}
