import { Body, Controller, Delete, HttpCode, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { MealFoodService } from './meal-food.service';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { CreateMealFoodDto } from './dto/meal-food.create.dto';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { UpdateMealDto } from 'src/meal/dto/meal.update.dto';
import { UpdateMealFoodDto } from './dto/meal-food.update.dto';

@Controller('mealFood')
export class MealFoodController {
      constructor(private readonly mealFoodService: MealFoodService,) {}

      @UsePipes(new ValidationPipe())
      @HttpCode(200)
      @Post()
      @Auth()
      async create(
        @Body() dto: CreateMealFoodDto
      ) {
        return this.mealFoodService.create(dto);
      }
  
      
      @UsePipes(new ValidationPipe())
      @HttpCode(200)
      @Put(':id')
      @Auth()
      async update(
        @Body() dto: UpdateMealFoodDto,
        @Param('id') id: string
      ) {
        return this.mealFoodService.update(dto,id);
      }
  
      @HttpCode(200)
      @Delete(':id')
      @Auth()
      async delete(
        @Param('id') id: string,
      ) {
        return this.mealFoodService.delete(id)
      }

}
