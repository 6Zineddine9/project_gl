import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';


const include = { department: true, position: true };

@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateEmployeeDto) {
    return this.prisma.employee.create({
      data: { ...dto, dateEmbauche: new Date(dto.dateEmbauche) },
      include,
    });
  }

  findAll() {
    return this.prisma.employee.findMany({ include });
  }

  findOne(id: string) {
    return this.prisma.employee.findUniqueOrThrow({ where: { id }, include });
  }

  update(id: string, dto: UpdateEmployeeDto) {
    const { dateEmbauche, ...rest } = dto;
    return this.prisma.employee.update({
      where: { id },
      data: { ...rest, ...(dateEmbauche && { dateEmbauche: new Date(dateEmbauche) }) },
      include,
    });
  }

  remove(id: string) {
    return this.prisma.employee.delete({ where: { id } });
  }
}