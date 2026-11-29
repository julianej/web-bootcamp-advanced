
import { validate } from 'class-validator';
import { describe, it, expect } from 'vitest';
import { CreateProductDto } from './create-product.dto.js';

// describe() is a Jest function 
// used to group multiple tests that belong together.

// npm install --save-dev @types/jest
// tets with: npx tsc --noEmit  

describe('CreateProductDto', () => {
  it('should accept a valid product', async () => {
    const dto = new CreateProductDto();
    dto.name = 'MacBook Pro';
    dto.priceInCents = 149999;

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should reject a negative price', async () => {
    const dto = new CreateProductDto();
    dto.name = 'MacBook Pro';
    dto.priceInCents = -100;

    const errors = await validate(dto);

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('priceInCents');
  });

  it('should reject a decimal price of 34.99', async () => {
    const dto = new CreateProductDto();
    dto.name = 'MacBook Pro';
    dto.priceInCents = 34.99;

    const errors = await validate(dto);

    expect(errors).toHaveLength(1);
    expect(errors[0].property).toBe('priceInCents');
  });
});
