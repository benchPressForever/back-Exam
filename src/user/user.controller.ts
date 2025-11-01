import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe, HttpCode, Put } from '@nestjs/common';
import { UserService } from './user.service';
import {UserUpdateDto } from './dto/user.update.dto';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { Auth } from 'src/auth/decorators/auth.decorator';


@Controller('user')
export class UserController {
 
  constructor(private readonly userService: UserService) {}


  	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Put()
	@Auth()
	async update(@CurrentUser('id') id: string, @Body() dto: UserUpdateDto) {
		return this.userService.update(id, dto)
	}
}
