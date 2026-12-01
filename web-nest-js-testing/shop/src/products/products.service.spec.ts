
import { Test } from "@nestjs/testing";
import { NotFoundException } from "@nestjs/common";
import { getRepositoryToken } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProductsService } from "./products.service.js";
import { Product } from "./product.entity.js";
import { UsersService } from "../users/users.service.js";


// Create src/products/products.service.spec.ts with the sandbox for ProductsService, 
// including vi.resetAllMocks(), and the two tests “returns the product with the given ID” 
// and “throws a NotFoundException for an unknown ID”. Run them.

// run the Test:
// npx vitest run src/products/products.service.spec.ts

// Or, if your package.json has the appropriate test script:
// npm test -- src/products/products.service.spec.ts

// ---- SANDBOX ---- //
describe("ProductsService", () => {
  let service: ProductsService;

  const product = {
    id: "lamp-id",
  } as Product;

  // Mock the product repository
  const products = {
    findOneBy: vi.fn(),
  } satisfies Pick<Repository<Product>, "findOneBy">;

  // Mock the users service
  const usersService = {
    getUserById: vi.fn(),
  } satisfies Pick<UsersService, "getUserById">;

  beforeEach(async () => {
    vi.resetAllMocks();

    const module = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useValue: products,
        },
        {
          provide: UsersService,
          useValue: usersService,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it("returns the product with the given ID", async () => {
    products.findOneBy.mockResolvedValue(product);

    await expect(service.getProductById("lamp-id")).resolves.toBe(
      product,
    );

    expect(products.findOneBy).toHaveBeenCalledWith({
      id: "lamp-id",
    });
  });

  it("throws a NotFoundException for an unknown ID", async () => {
    products.findOneBy.mockResolvedValue(null);

    await expect(
      service.getProductById("unknown-id"),
    ).rejects.toThrow(NotFoundException);
  });
});
