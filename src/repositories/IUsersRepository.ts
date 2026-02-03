import { CreateUserDto } from '../users/dto/create-user.dto';
import { UpdateUserDto } from '../users/dto/update-user.dto';

export interface IUsersRepository {
    createUser(user: CreateUserDto): Promise<CreateUserDto>;
    findUserByEmail(email: string): Promise<CreateUserDto | null>;
    findUserById(id: string): Promise<CreateUserDto | null>;
    findAllUsers(): Promise<CreateUserDto[]>;
    updateUser(user: CreateUserDto & { id: number }): Promise<UpdateUserDto>;
    deleteUser(id: string): Promise<void>;
}
