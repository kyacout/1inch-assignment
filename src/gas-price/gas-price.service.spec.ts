import { ServiceUnavailableException } from '@nestjs/common';
import { GasPriceService } from './gas-price.service';

describe('GasPriceService', () => {
  let service: GasPriceService;

  beforeEach(() => {
    service = Object.create(GasPriceService.prototype) as GasPriceService;
    Object.assign(service, {
      cachedGasPrice: null,
      updatedAt: null,
    });
  });

  it('should throw ServiceUnavailableException when cache is empty', () => {
    expect(() => service.getGasPrice()).toThrow(ServiceUnavailableException);
  });

  it('should return cached gas price when available', () => {
    const now = new Date('2026-03-23T12:00:00Z');
    Object.assign(service, {
      cachedGasPrice: '30000000000',
      updatedAt: now,
    });

    const result = service.getGasPrice();

    expect(result).toEqual({
      gasPrice: '30000000000',
      updatedAt: '2026-03-23T12:00:00.000Z',
    });
  });
});
