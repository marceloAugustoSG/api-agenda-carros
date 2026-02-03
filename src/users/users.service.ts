import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import type { IUsersRepository } from '../repositories/IUsersRepository';
import { USERS_REPOSITORY } from './users.constants';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @Inject(USERS_REPOSITORY)
        private readonly usersRepository: IUsersRepository,
    ) { }

    async create(createUserDto: CreateUserDto) {
        const existing = await this.usersRepository.findUserByEmail(createUserDto.email);
        if (existing) {
            throw new ConflictException('Já existe um usuário com este email');
        }
        return this.usersRepository.createUser(createUserDto);
    }

    async findOne(id: string) {
        const user = await this.usersRepository.findUserById(id);
        if (!user) {
            throw new NotFoundException(`Usuário com id ${id} não encontrado`);
        }
        return user;
    }

    async findByEmail(email: string) {
        const user = await this.usersRepository.findUserByEmail(email);
        if (!user) {
            throw new NotFoundException(`Usuário com email ${email} não encontrado`);
        }
        return user;
    }
    async findAll() {
        return this.usersRepository.findAllUsers();
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        const user = (await this.usersRepository.findUserById(id)) as (CreateUserDto & { id: number }) | null;
        if (!user) {
            throw new NotFoundException(`Usuário com id ${id} não encontrado`);
        }
        const data: CreateUserDto & { id: number } = {
            ...user,
            ...(updateUserDto.name !== undefined && { name: updateUserDto.name }),
            ...(updateUserDto.email !== undefined && { email: updateUserDto.email }),
            ...(updateUserDto.password !== undefined && { password: updateUserDto.password }),
        };
        return this.usersRepository.updateUser(data);
    }

    async remove(id: string) {
        const user = (await this.usersRepository.findUserById(id)) as (CreateUserDto & { id: number }) | null;
        if (!user) {
            throw new NotFoundException(`Usuário com id ${id} não encontrado`);
        }
        await this.usersRepository.deleteUser(user.id.toString());
    }
}
