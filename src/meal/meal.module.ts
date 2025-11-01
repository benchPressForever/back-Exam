import { forwardRef, Module } from '@nestjs/common';
import { MealService } from './meal.service';
import { MealController } from './meal.controller';
import { PrismaService } from 'src/prisma.service';
import { FoodService } from 'src/food/food.service';
import { MealFoodService } from 'src/meal-food/meal-food.service';
import { MealFoodModule } from 'src/meal-food/meal-food.module';
import { DailySummariesModule } from 'src/daily_summaries/daily_summaries.module';

@Module({
  imports:[DailySummariesModule],
  controllers: [MealController],
  providers: [MealService, PrismaService],
  exports:[MealService]
})
export class MealModule {}
