import {
  Injectable,
  Logger,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { ZeroAddress } from 'ethers';
import { UniswapV2Service } from './uniswap-v2.service';
import { UniswapV2MathService } from './uniswap-v2-math.service';
import { WETH } from '../common/constants/addresses';

@Injectable()
export class SwapService {
  private readonly logger = new Logger(SwapService.name);

  constructor(
    private readonly uniswapV2: UniswapV2Service,
    private readonly math: UniswapV2MathService,
  ) {}

  async getReturn(fromToken: string, toToken: string, amountIn: string) {
    this.logger.log(
      `Swap quote: ${fromToken} → ${toToken}, amountIn: ${amountIn}`,
    );
    if (fromToken === toToken)
      throw new BadRequestException('Tokens must differ');

    const amount = BigInt(amountIn);

    // Try direct pair first
    const pairAddress = await this.uniswapV2.getPairAddress(fromToken, toToken);

    if (pairAddress !== ZeroAddress) {
      const { reserveA, reserveB } = await this.uniswapV2.getReserves(
        pairAddress,
        fromToken,
      );
      const amountOut = this.math.getAmountOut(amount, reserveA, reserveB);
      return { amountOut: amountOut.toString() };
    }

    // Fallback: route through WETH
    this.logger.log(
      `No direct pair, routing through WETH: ${fromToken} → WETH → ${toToken}`,
    );
    return this.getReturnViaWeth(fromToken, toToken, amount);
  }

  private async getReturnViaWeth(
    fromToken: string,
    toToken: string,
    amountIn: bigint,
  ) {
    // Hop 1: fromToken → WETH
    const pair1 = await this.uniswapV2.getPairAddress(fromToken, WETH);
    if (pair1 === ZeroAddress)
      throw new NotFoundException('No liquidity route found');

    const { reserveA: r1A, reserveB: r1B } = await this.uniswapV2.getReserves(
      pair1,
      fromToken,
    );
    const intermediateAmount = this.math.getAmountOut(amountIn, r1A, r1B);

    // Hop 2: WETH → toToken
    const pair2 = await this.uniswapV2.getPairAddress(WETH, toToken);
    if (pair2 === ZeroAddress)
      throw new NotFoundException('No liquidity route found');

    const { reserveA: r2A, reserveB: r2B } = await this.uniswapV2.getReserves(
      pair2,
      WETH,
    );
    const amountOut = this.math.getAmountOut(intermediateAmount, r2A, r2B);

    return { amountOut: amountOut.toString() };
  }
}
