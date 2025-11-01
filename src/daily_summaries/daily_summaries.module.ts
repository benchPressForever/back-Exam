import { forwardRef, Module } from '@nestjs/common';
import { DailySummariesService } from './daily_summaries.service';
import { DailySummariesController } from './daily_summaries.controller';
import { PrismaService } from 'src/prisma.service';
import { MealFoodModule } from 'src/meal-food/meal-food.module';

@Module({
  controllers: [DailySummariesController],
  providers: [DailySummariesService,PrismaService],
  exports: [DailySummariesService]
})
export class DailySummariesModule {}
