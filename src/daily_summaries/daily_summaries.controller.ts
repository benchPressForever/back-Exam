import { Body,Post, Controller, Param, Query, ValidationPipe, HttpCode, UsePipes, Put, Delete, Get } from '@nestjs/common';
import { DailySummariesService } from './daily_summaries.service';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { GetDailySummariesQueryDto } from './dto/daily_summaries.get-date.dto';
import { UpdateDailySummaries } from './dto/daily_summaries.update.dto';
import { CreateDailySummaries } from './dto/daily_summaries.create.dto';
import { Auth } from 'src/auth/decorators/auth.decorator';

@Controller('daily-summaries')
export class DailySummariesController {
  constructor(private readonly dailySummariesService: DailySummariesService) {}

      @UsePipes(new ValidationPipe())
      @HttpCode(200)
      @Post()
      @Auth()
      async create(@Body() dto: CreateDailySummaries,@CurrentUser('id') id: string) {
        return this.dailySummariesService.create(id,dto);
      }
  
      
      @UsePipes(new ValidationPipe())
      @HttpCode(200)
      @Put(':id')
      @Auth()
      async update(
        @Body() dto: UpdateDailySummaries,
        @CurrentUser('id') userId: string,
        @Param('id') id: string
      ) {
        return this.dailySummariesService.update(userId,id,dto);
      }
  
      @HttpCode(200)
      @Delete(':id')
      @Auth()
      async delete(
        @Param('id') id: string,
        @CurrentUser('id') userId: string
      ) {
        return this.dailySummariesService.delete(id)
      }
  
  
      @Get('byDate')
      @Auth()
      async getByDate(
          @Query() dto: GetDailySummariesQueryDto,
          @CurrentUser('id') userId: string
      ){
        return this.dailySummariesService.getByDate(userId,dto)
      }

			@Get()
			@Auth()
			async getAll(
				@CurrentUser('id') userId: string
			){
				return this.dailySummariesService.getAll(userId)
			}

}
