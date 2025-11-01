import {
	Injectable,
	NotFoundException,
} from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { RecommendationCreateDto } from './dto/recommendation.create.dto'

@Injectable()
export class RecommendationService {

	constructor(private prisma: PrismaService) {}
	
	async create(dto:RecommendationCreateDto) {
		return await this.prisma.recommendation.create({
			data: {
				...dto
			}
		})
	}

	async getAll(){
		return await this.prisma.recommendation.findMany()
	}

	async getById(id:string){
		return await this.prisma.recommendation.findUnique({
			where:{
				id
			}
		})
	}

	async delete(id:string){
		return await this.prisma.recommendation.delete({
			where:{
				id
			}
		})
	}

	async update(id:string,dto : Partial<RecommendationCreateDto>){
			const recommendation = await this.getById(id);

			if(!recommendation){
				throw new NotFoundException('No recommendation found')
			}

			return await this.prisma.recommendation.update({
				where:{
					id
				},
				data:{
					...dto,
				}
			})
	}
}
