import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDTO } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) {}

    async createUser(dto: CreateUserDTO) {
        return this.prisma.user.create({data: dto})
    }

    async findByEmail(email: string) {
        return this.prisma.user.findUnique({where: {email}})
    }
}
