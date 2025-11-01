import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe,UsePipes, HttpCode, Put, Query } from '@nestjs/common';
import { FoodService } from './food.service';
import { CreateFoodDto } from './dto/food.create.dto';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { UpdateFoodDto } from './dto/food.update.dto copy';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { GetFoodsQueryDto } from './dto/food.get.dto';


@Controller('food')
export class FoodController {
  constructor(private readonly foodService: FoodService) {}

  @UsePipes(new ValidationPipe())
  @HttpCode(200)
  @Post()
  @Auth()
  create(@Body() createFoodDto: CreateFoodDto[]) {
    return this.foodService.createMany(createFoodDto);
  }


  @Get()
  @Auth()
  @UsePipes(new ValidationPipe({transform: true }))
  getByName(@Query() dto: GetFoodsQueryDto) {
    return this.foodService.searchByName(dto.name,dto.page,dto.limit);
  }

  @Get(':id')
  @Auth()
  getById(@Param('id') id: string){
      return this.foodService.getById(id)
  }

  @UsePipes(new ValidationPipe())
  @HttpCode(200)
  @Put(':id')
  @Auth()
  update(@Param('id') id: string, @Body() updateFoodDto: UpdateFoodDto,@CurrentUser('id') userId : string) {
    return this.foodService.update(id, updateFoodDto);
  }

  @Delete(':id')
  @HttpCode(200)
  @Auth()
  delete(@Param('id') id: string) {
    return this.foodService.delete(id);
  }
}
