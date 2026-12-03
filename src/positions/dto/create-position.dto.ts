import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreatePositionDto {
  @IsString()
  @IsNotEmpty()
  intitule: string;

  @IsNumber()
  @Min(0)
  salaireBase: number;
}