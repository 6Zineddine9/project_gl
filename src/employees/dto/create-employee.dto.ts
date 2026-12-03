import { IsDateString, IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateEmployeeDto {
  @IsString() @IsNotEmpty()
  matricule: string;

  @IsString() @IsNotEmpty()
  nom: string;

  @IsString() @IsNotEmpty()
  prenom: string;

  @IsEmail()
  email: string;

  @IsString() @IsNotEmpty()
  telephone: string;

  @IsDateString()
  dateEmbauche: string;

  @Matches(/^[0-9a-fA-F]{24}$/, { message: 'departmentId invalide' })
  departmentId: string;

  @Matches(/^[0-9a-fA-F]{24}$/, { message: 'positionId invalide' })
  positionId: string;
}