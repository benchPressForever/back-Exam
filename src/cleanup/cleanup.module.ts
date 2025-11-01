import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { CleanupService } from './cleanup.service';
import { PrismaService } from 'src/prisma.service';
import { DailySummariesModule } from 'src/daily_summaries/daily_summaries.module';
import { MealModule } from 'src/meal/meal.module';


@Module({
  imports: [
    ScheduleModule.forRoot(), 
    DailySummariesModule,
    MealModule
  ],
  providers: [CleanupService,PrismaService],
  exports: [CleanupService],
})
export class CleanupModule {}