import { Module } from '@nestjs/common';
import { MealFoodService } from './meal-food.service';
import { MealFoodController } from './meal-food.controller';
import { PrismaService } from 'src/prisma.service';
import { MealModule } from 'src/meal/meal.module';

@Module({
  imports:[MealModule],
  controllers: [MealFoodController],
  providers: [MealFoodService,PrismaService],
  exports : [MealFoodService]
})
export class MealFoodModule {}
