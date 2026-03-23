import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class UniswapV2MathService {
  // UniswapV2 constant product formula (x * y = k)
  // (x + dx) * (y - dy) = k
  // with 0.3% fee:
  // amountOut = (amountIn * 997 * reserveOut) / (reserveIn * 1000 + amountIn * 997)
  // 997/1000 accounts for the fee using integer math to avoid floating point.
  getAmountOut(
    amountIn: bigint,
    reserveIn: bigint,
    reserveOut: bigint,
  ): bigint {
    if (amountIn <= 0n)
      throw new BadRequestException('amountIn must be positive');
    if (reserveIn <= 0n || reserveOut <= 0n)
      throw new BadRequestException('Insufficient liquidity');

    const amountInWithFee = amountIn * 997n;
    const numerator = amountInWithFee * reserveOut;
    const denominator = reserveIn * 1000n + amountInWithFee;

    return numerator / denominator;
  }
}
