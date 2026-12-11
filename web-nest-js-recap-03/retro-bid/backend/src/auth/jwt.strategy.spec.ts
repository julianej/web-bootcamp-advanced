
import { getJwtSecret } from './jwt.strategy.js';

// TEST in Terminal: npm test -- jwt.strategy.spec.ts

describe('getJwtSecret', () => {
  // Save the original environment variable.
  const originalSecret = process.env.JWT_SECRET;

  afterEach(() => {
    // Restore the original environment after every test.
    if (originalSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalSecret;
    }
  });

  it('should return JWT_SECRET when it exists', () => {
    // Arrange
    process.env.JWT_SECRET = 'test-secret-123';

    // Act
    const result = getJwtSecret();

    // Assert
    expect(result).toBe('test-secret-123');
  });

  it('should throw an error when JWT_SECRET is missing', () => {
    // Arrange
    delete process.env.JWT_SECRET;

    // Act & Assert
    expect(() => getJwtSecret()).toThrow(
      'JWT_SECRET is not configured',
    );
  });

  it('should throw an error when JWT_SECRET is empty', () => {
    // Arrange
    process.env.JWT_SECRET = '';

    // Act & Assert
    expect(() => getJwtSecret()).toThrow(
      'JWT_SECRET is not configured',
    );
  });
});
