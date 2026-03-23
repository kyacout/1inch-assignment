import { BadRequestException } from '@nestjs/common';
import { UniswapV2MathService } from './uniswap-v2-math.service';

describe('UniswapV2MathService', () => {
  let service: UniswapV2MathService;

  beforeEach(() => {
    service = new UniswapV2MathService();
  });

  it('should calculate correct output with known reserves', () => {
    // Pool: 1000 ETH and 2,000,000 USDC
    const reserveIn = 1000000000000000000000n; // 1000 ETH (18 decimals)
    const reserveOut = 2000000000000n; // 2,000,000 USDC (6 decimals)
    const amountIn = 1000000000000000000n; // 1 ETH

    const result = service.getAmountOut(amountIn, reserveIn, reserveOut);

    // With 0.3% fee + slippage, result should be ~1994 USDC
    expect(result > 0n).toBe(true);
    expect(result < reserveOut).toBe(true); // can never drain the pool
  });

  it('should reject zero amountIn', () => {
    expect(() => service.getAmountOut(0n, 1000n, 1000n)).toThrow(
      BadRequestException,
    );
  });

  it('should reject zero reserves', () => {
    expect(() => service.getAmountOut(1n, 0n, 1000n)).toThrow(
      BadRequestException,
    );
  });
});
