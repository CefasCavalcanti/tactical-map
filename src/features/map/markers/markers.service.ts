import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Marker } from './entities/marker.entity';
import { CreateMarkerDto } from './dto/create-marker.dto';
import { UpdateMarkerDto } from './dto/update-marker.dto';

@Injectable()
export class MarkersService {
  constructor(
    @InjectRepository(Marker)
    private readonly markerRepository: Repository<Marker>,
  ) {}

  async create(dto: CreateMarkerDto): Promise<Marker> {
    const marker = this.markerRepository.create(dto);
    return this.markerRepository.save(marker);
  }

  async findAll(): Promise<Marker[]> {
    return this.markerRepository.find();
  }

  async findOne(id: string): Promise<Marker> {
    const marker = await this.markerRepository.findOne({ where: { id } });
    if (!marker) throw new NotFoundException('Marker não encontrado');
    return marker;
  }

  async update(id: string, dto: UpdateMarkerDto): Promise<Marker> {
    const marker = await this.findOne(id);
    Object.assign(marker, dto);
    return this.markerRepository.save(marker);
  }

  async remove(id: string): Promise<void> {
    const result = await this.markerRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Marker não encontrado');
    }
  }
}
