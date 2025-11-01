import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Post,
	Put,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { GoalService } from './goal.service';
import { Auth } from '../auth/decorators/auth.decorator'
import { CurrentUser } from '../auth/decorators/user.decorator'
import { CreateGoalDto } from './dto/goal.create.dto'
import { UpdateGoalDto } from './dto/goal.update.dto'

@Controller('goal')
export class GoalController {
  constructor(private readonly goalService: GoalService) {}

	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Post()
	@Auth()
	async create(@Body() dto: CreateGoalDto,@CurrentUser('id') id: string) {
		return this.goalService.create(id,dto);
	}


	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Put()
	@Auth()
	async update(
		@Body() dto: UpdateGoalDto,
		@CurrentUser('id') userId: string
	) {
		return this.goalService.update(userId,dto);
	}


	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Put("recalculate")
	@Auth()
	async recalculate(
		@Body() dto: CreateGoalDto,
		@CurrentUser('id') userId: string
	) {
		return this.goalService.recalculate(userId,dto);
	}

	@HttpCode(200)
	@Delete()
	@Auth()
	async delete(
		@CurrentUser('id') userId: string
	) {
		return this.goalService.delete(userId)
	}

	@Get()
	@Auth()
	async get(@CurrentUser('id') userId: string) {
		return this.goalService.get(userId)
	}
}
