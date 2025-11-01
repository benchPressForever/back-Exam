import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Param,
	Post,
	Put,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { RecommendationService } from './recommendation.service';
import { Auth } from '../auth/decorators/auth.decorator'
import { RecommendationCreateDto } from './dto/recommendation.create.dto'

@Controller('recommendation')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Post()
	@Auth()
	create(@Body() createRecommendationDto: RecommendationCreateDto) {
		return this.recommendationService.create(createRecommendationDto);
	}


	@Get()
	@Auth()
	@UsePipes(new ValidationPipe({transform: true }))
	getAll() {
		return this.recommendationService.getAll();
	}

	@Get(':id')
	@Auth()
	getById(@Param('id') id: string){
		return this.recommendationService.getById(id)
	}

	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Put(':id')
	@Auth()
	update(@Param('id') id: string, @Body() updateRecommendationDto: Partial<RecommendationCreateDto>){
		return this.recommendationService.update(id, updateRecommendationDto);
	}

	@Delete(':id')
	@HttpCode(200)
	@Auth()
	delete(@Param('id') id: string) {
		return this.recommendationService.delete(id);
	}
}


