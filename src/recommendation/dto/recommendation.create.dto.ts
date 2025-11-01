import { IsString, MaxLength } from 'class-validator'

export class RecommendationCreateDto {
	@IsString()
	@MaxLength(200)
	title: string;

	@IsString()
	text: string;
}

	