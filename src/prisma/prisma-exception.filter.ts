import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(e: any, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();

    if (e instanceof HttpException) {
      return res.status(e.getStatus()).json(e.getResponse());
    }

    const map: Record<string, [number, string]> = {
      P2002: [HttpStatus.CONFLICT, `Valeur déjà utilisée : ${JSON.stringify(e?.meta?.target)}`],
      P2025: [HttpStatus.NOT_FOUND, 'Élément introuvable'],
      P2023: [HttpStatus.BAD_REQUEST, 'Identifiant invalide'],
      P2003: [HttpStatus.BAD_REQUEST, 'Suppression impossible : des employés sont liés à cet élément'],
      P2014: [HttpStatus.BAD_REQUEST, 'Suppression impossible : des employés sont liés à cet élément'],
    };

    const found = map[e?.code];
    if (found) {
      return res.status(found[0]).json({ statusCode: found[0], message: found[1] });
    }

    console.error(e);
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ statusCode: 500, message: 'Internal server error' });
  }
}