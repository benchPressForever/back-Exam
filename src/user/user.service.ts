import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { hash } from 'argon2'
import {UserUpdateDto } from './dto/user.update.dto';
import { RegisterDto } from 'src/auth/dto/register.dto';


@Injectable()
export class UserService {
  
  constructor(private prisma: PrismaService) {}

	getById(id: string) {
		return this.prisma.user.findUnique({
			where: {
				id
			},
			include: {
				meals: true
			}
		})
	}


  getByEmail(email: string) {
		return this.prisma.user.findUnique({
			where: {
				email
			}
		})
	}

  async create(dto: RegisterDto) {
		const user = {
			email: dto.email,
			name: dto.name,
			age : dto.age,
			password: await hash(dto.password),
      		gender: dto.gender
		}

		return this.prisma.user.create({
			data: user
		})
	}

	async update(id: string, dto: UserUpdateDto) {
		let data = dto

		if (dto.password) {
			data = { ...dto, password: await hash(dto.password) }
		}

		return this.prisma.user.update({
			where: {
				id
			},
			data,
			select: {
				name: true,
				email: true,
				gender: true,
				age: true,
			}
		})
	}
}
