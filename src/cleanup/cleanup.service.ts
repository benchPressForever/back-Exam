
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma.service';
import { DailySummariesService } from 'src/daily_summaries/daily_summaries.service';
import { MealService } from 'src/meal/meal.service';

@Injectable()
export class CleanupService {
  private readonly logger = new Logger(CleanupService.name);

  constructor(
    private dailyService : DailySummariesService,
    private mealService : MealService
  ){}

  @Cron('0 21 * * *') // Очистка каждый день в 21:00
  async handleDailyCleanup() {
    this.logger.log('Запуск ежедневной очистки старых записей...');
    await this.cleanupOldRecords();
  }

  async cleanupOldRecords() {
    try {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      // Удаляем записи meal старше 7 дней
      const deletedMeals = await this.mealService.deleteMealsAgoDate(sevenDaysAgo)

      // Удаляем daily_summaries старше 7 дней
      const deletedSummaries = await this.dailyService.deleteSummariesAgoDate(sevenDaysAgo)

      this.logger.log(
        `Очистка завершена. Удалено: ${deletedSummaries.count} daily summaries, ${deletedMeals.count} meals`,
      );

      return {
        deletedSummaries: deletedSummaries.count,
        deletedMeals: deletedMeals.count,
      };
    } catch (error) {
      this.logger.error('Ошибка при очистке старых записей:', error);
      throw error;
    }
  }

  // Дополнительный метод для ручного запуска очистки
  async manualCleanup() {
    this.logger.log('Ручной запуск очистки...');
    return await this.cleanupOldRecords();
  }
}