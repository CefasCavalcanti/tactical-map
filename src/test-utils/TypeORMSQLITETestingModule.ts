import { TypeOrmModule } from '@nestjs/typeorm';
import { Marker } from '../features/map/markers/entities/marker.entity';

export const TypeOrmSQLITETestingModule = () => [
  TypeOrmModule.forRoot({
    type: 'better-sqlite3',
    database: ':memory:',
    dropSchema: true,
    entities: [Marker],
    synchronize: true,
  }),
  TypeOrmModule.forFeature([Marker]),
];
