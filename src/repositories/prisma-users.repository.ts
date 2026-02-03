import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { IUsersRepository } from './IUsersRepository';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from '../users/dto/update-user.dto';

@Injectable()
export class PrismaUsersRepository implements IUsersRepository {
    constructor(private readonly prisma: PrismaService) { }

    async createUser(user: CreateUserDto): Promise<CreateUserDto> {
        return this.prisma.user.create({ data: user });
    }

    updateUser(user: CreateUserDto & { id: number }): Promise<UpdateUserDto> {
        return this.prisma.user.update({ where: { id: user.id }, data: user });
    }

    async findUserByEmail(email: string): Promise<CreateUserDto | null> {
        return this.prisma.user.findUnique({ where: { email } });
    }

    async findUserById(id: string): Promise<CreateUserDto | null> {
        const idNum = parseInt(id, 10);
        if (Number.isNaN(idNum)) return null;
        return this.prisma.user.findUnique({ where: { id: idNum } });
    }
    findAllUsers(): Promise<CreateUserDto[]> {
        return this.prisma.user.findMany();
    }

    async deleteUser(id: string): Promise<void> {
        const idNum = parseInt(id, 10);
        if (!Number.isNaN(idNum)) {
            await this.prisma.user.delete({ where: { id: idNum } });
        }
    }
}