import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateUserDto {
    @IsOptional()
    @IsString({ message: 'O nome deve ser uma string' })
    @MinLength(2, { message: 'O nome deve ter pelo menos 2 caracteres' })
    name?: string;

    @IsOptional()
    @IsEmail({}, { message: 'O email deve ser um email válido' })
    email?: string;

    @IsOptional()
    @IsString({ message: 'A senha deve ser uma string' })
    @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' })
    password?: string;
}