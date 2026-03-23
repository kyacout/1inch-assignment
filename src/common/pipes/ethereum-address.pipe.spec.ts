import { BadRequestException } from '@nestjs/common';
import { ParseEthereumAddressPipe } from './ethereum-address.pipe';

describe('ParseEthereumAddressPipe', () => {
  const pipe = new ParseEthereumAddressPipe();

  it('should return checksummed address for valid lowercase input', () => {
    const result = pipe.transform('0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2');
    expect(result).toBe('0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2');
  });

  it('should accept a valid checksummed address', () => {
    const checksummed = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';
    expect(pipe.transform(checksummed)).toBe(checksummed);
  });

  it('should reject an invalid address', () => {
    expect(() => pipe.transform('not-an-address')).toThrow(BadRequestException);
  });

  it('should reject an address with bad checksum', () => {
    expect(() =>
      pipe.transform('0xC02aaA39b223FE8D0A0e5c4F27eAD9083C756Cc2'),
    ).toThrow(BadRequestException);
  });

  it('should reject an address that is too short', () => {
    expect(() => pipe.transform('0x123')).toThrow(BadRequestException);
  });
});
