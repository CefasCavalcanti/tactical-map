/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { MarkersController } from '../markers.controller';
import { MarkersService } from '../markers.service';
import { CreateMarkerDto, MarkerType } from '../dto/create-marker.dto';
import { UpdateMarkerDto } from '../dto/update-marker.dto';

describe('MarkersController', () => {
  let controller: MarkersController;
  let service: MarkersService;

  const mockMarker = {
    id: 'uuid-123',
    nome: 'UBS Central',
    tipo: MarkerType.UBS,
    latitude: -23.5,
    longitude: -46.6,
    descricao: 'Unidade Básica de Saúde Central',
  };

  const mockMarkersService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MarkersController],
      providers: [{ provide: MarkersService, useValue: mockMarkersService }],
    }).compile();

    controller = module.get<MarkersController>(MarkersController);
    service = module.get<MarkersService>(MarkersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ------------------------------------------------------
  // TESTE: criação de marker
  // ------------------------------------------------------
  describe('create()', () => {
    it('deve criar um marker com sucesso', async () => {
      const dto: CreateMarkerDto = {
        nome: 'UBS Central',
        tipo: MarkerType.UBS,
        latitude: -23.5,
        longitude: -46.6,
        descricao: 'Unidade Básica de Saúde Central',
      };

      mockMarkersService.create.mockResolvedValue(mockMarker);

      const result = await controller.create(dto);

      expect(service.create).toHaveBeenCalledWith(dto);
      expect(result).toEqual(mockMarker);
    });
  });

  // ------------------------------------------------------
  // TESTE: listagem de markers
  // ------------------------------------------------------
  describe('findAll()', () => {
    it('deve retornar uma lista de markers', async () => {
      mockMarkersService.findAll.mockResolvedValue([mockMarker]);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual([mockMarker]);
    });
  });

  // ------------------------------------------------------
  // TESTE: busca por ID
  // ------------------------------------------------------
  describe('findOne()', () => {
    it('deve retornar um marker específico', async () => {
      mockMarkersService.findOne.mockResolvedValue(mockMarker);

      const result = await controller.findOne('uuid-123');

      expect(service.findOne).toHaveBeenCalledWith('uuid-123');
      expect(result).toEqual(mockMarker);
    });
  });

  // ------------------------------------------------------
  // TESTE: atualização
  // ------------------------------------------------------
  describe('update()', () => {
    it('deve atualizar um marker existente', async () => {
      const dto: UpdateMarkerDto = { nome: 'UBS Atualizada' };
      const updated = { ...mockMarker, nome: 'UBS Atualizada' };

      mockMarkersService.update.mockResolvedValue(updated);

      const result = await controller.update('uuid-123', dto);

      expect(service.update).toHaveBeenCalledWith('uuid-123', dto);
      expect(result).toEqual(updated);
    });
  });

  // ------------------------------------------------------
  // TESTE: remoção
  // ------------------------------------------------------
  describe('remove()', () => {
    it('deve remover um marker pelo ID', async () => {
      mockMarkersService.remove.mockResolvedValue(undefined);

      await controller.remove('uuid-123');

      expect(service.remove).toHaveBeenCalledWith('uuid-123');
    });
  });
});
