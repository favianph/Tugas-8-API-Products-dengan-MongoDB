import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// Semua field jadi optional (untuk partial update)
export class UpdateProductDto extends PartialType(CreateProductDto) {}
