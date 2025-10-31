import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule, getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Marker } from '../entities/marker.entity';

describe('Marker Entity', () => {
  let markerRepo: Repository<Marker>;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          dropSchema: true,
          entities: [Marker],
          synchronize: true,
        }),
        TypeOrmModule.forFeature([Marker]),
      ],
    }).compile();

    markerRepo = module.get(getRepositoryToken(Marker));
  });

  it('should create and find a marker', async () => {
    const marker = markerRepo.create({
      name: 'Farmácia Popular Central',
      type: 'POPULAR_PHARMACY',
      latitude: -8.06379,
      longitude: -34.8711,
      address: 'Av. Central, 1000 - Recife',
      phone: '(81) 3333-0000',
      iconUrl: '/icons/farmacia-popular.svg',
    });

    const saved = await markerRepo.save(marker);
    expect(saved.id).toBeDefined();

    const found = await markerRepo.findOne({ where: { id: saved.id } });
    expect(found?.name).toBe('Farmácia Popular Central');
    expect(found?.type).toBe('POPULAR_PHARMACY');
  });

  it('should filter active markers by type', async () => {
    await markerRepo.save([
      markerRepo.create({
        name: 'UBS Boa Vista',
        type: 'UBS',
        latitude: -8.063,
        longitude: -34.87,
      }),
      markerRepo.create({
        name: 'Farmácia Privada X',
        type: 'PRIVATE_PHARMACY',
        latitude: -8.064,
        longitude: -34.871,
        isActive: false,
      }),
    ]);

    const ubsMarkers = await markerRepo.findBy({
      type: 'UBS',
      isActive: true,
    });
    expect(ubsMarkers.length).toBe(1);
  });
});
