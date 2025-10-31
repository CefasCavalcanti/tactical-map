import { Test, TestingModule } from '@nestjs/testing';
import { MarkersService } from '../markers.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Marker } from '../entities/marker.entity';
import { Repository } from 'typeorm';
import { CreateMarkerDto } from '../dto/create-marker.dto';

describe('MarkersService', () => {
  let service: MarkersService;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  let repo: Repository<Marker>;

  const mockMarker = {
    id: 'uuid',
    nome: 'UBS Central',
    tipo: 'UBS',
    latitude: -23.5,
    longitude: -46.6,
  };

  const mockRepo = {
    create: jest.fn().mockReturnValue(mockMarker),
    save: jest.fn().mockResolvedValue(mockMarker),
    find: jest.fn().mockResolvedValue([mockMarker]),
    findOne: jest.fn().mockResolvedValue(mockMarker),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MarkersService,
        { provide: getRepositoryToken(Marker), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<MarkersService>(MarkersService);
    repo = module.get<Repository<Marker>>(getRepositoryToken(Marker));
  });

  it('deve criar um marker', async () => {
    expect(await service.create(mockMarker as CreateMarkerDto)).toEqual(
      mockMarker as CreateMarkerDto,
    );
  });

  it('deve retornar todos os markers', async () => {
    expect(await service.findAll()).toEqual([mockMarker]);
  });

  it('deve retornar um marker pelo id', async () => {
    expect(await service.findOne('uuid')).toEqual(mockMarker);
  });

  it('deve remover um marker', async () => {
    await expect(service.remove('uuid')).resolves.toBeUndefined();
  });
});
