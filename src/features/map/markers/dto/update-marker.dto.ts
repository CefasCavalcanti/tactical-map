import { PartialType } from '@nestjs/mapped-types';
import { CreateMarkerDto } from './create-marker.dto';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export class UpdateMarkerDto extends PartialType(CreateMarkerDto) {}
