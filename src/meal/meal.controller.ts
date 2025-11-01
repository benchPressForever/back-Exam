import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, HttpCode, ValidationPipe, Put, Query } from '@nestjs/common';
import { MealService } from './meal.service';
import { CreateMealDto} from './dto/meal.create.dto';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { UpdateMealDto } from './dto/meal.update.dto';
import { GetMealsQueryDto } from './dto/meal.get.dto';


@Controller('meal')
export class MealController {
    constructor(private readonly mealService: MealService) {}

    @UsePipes(new ValidationPipe())
    @HttpCode(200)
    @Post()
    @Auth()
    async create(@Body() dto: CreateMealDto,@CurrentUser('id') id: string) {
      return this.mealService.create(id,dto);
    }

    
    @UsePipes(new ValidationPipe())
    @HttpCode(200)
    @Put(':id')
    @Auth()
    async update(
      @Body() dto: UpdateMealDto,
      @CurrentUser('id') userId: string,
      @Param('id') id: string
    ) {
      return this.mealService.update(userId,id,dto);
    }

    @HttpCode(200)
    @Delete(':id')
    @Auth()
    async delete(
      @Param('id') id: string,
      @CurrentUser('id') userId: string
    ) {
      return this.mealService.delete(id, userId)
    }

    @Get(":id")
    @Auth()
    async getById(
      @Param('id') id: string
    ) {
      return this.mealService.getById(id)
    }

    @Get()
    @Auth()
    async getAll(
        @Query() dto: GetMealsQueryDto,
        @CurrentUser('id') userId: string
    ){
      return this.mealService.getAllMeals(dto,userId)
    }






}
