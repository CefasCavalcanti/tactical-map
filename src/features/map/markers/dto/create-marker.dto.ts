/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export enum MarkerType {
  UBS = 'UBS',
  FARMACIA_POPULAR = 'FARMACIA_POPULAR',
  OUTRO = 'OUTRO',
}

export class CreateMarkerDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsEnum(MarkerType)
  tipo: MarkerType;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;

  @IsString()
  @IsOptional()
  descricao?: string;

  @IsString()
  @IsOptional()
  endereco?: string;
}
