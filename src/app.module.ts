import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { FoodModule } from './food/food.module';
import { MealModule } from './meal/meal.module';
import { MealFoodModule } from './meal-food/meal-food.module';
import { DailySummariesModule } from './daily_summaries/daily_summaries.module';
import { CleanupService } from './cleanup/cleanup.service';
import { CleanupModule } from './cleanup/cleanup.module';
import { GoalModule } from './goal/goal.module';
import { RecommendationModule } from './recommendation/recommendation.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    AuthModule, 
    UserModule, 
    FoodModule,
    MealModule, 
    MealFoodModule, 
    DailySummariesModule,
    CleanupModule,
    GoalModule,
    RecommendationModule
  ]
})
export class AppModule {}
