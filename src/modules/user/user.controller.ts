import { Controller,Post,Get,Body,UseGuards} from '@nestjs/common';
import {UserService} from './user.service'
import {UserDto} from '../../common/Dto/user.dto'
import { logindto } from 'src/common/Dto/login-dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/Guards/jwt.guard';


@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService){}

    @Post('register')
    register(@Body() body:UserDto){
        return this.userService.register(body)
    }

    @Post('login')
    login(@Body() body:logindto){
        return this.userService.login(body)
    }

    @ApiBearerAuth('access-token')
    @UseGuards(JwtAuthGuard)
    @Get('profile')
    profile(body:any){
        return this.userService.fetchdetail(body)
    }
}
