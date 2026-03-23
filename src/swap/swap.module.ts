import { Module } from '@nestjs/common';
import { SwapController } from './swap.controller';
import { SwapService } from './swap.service';
import { UniswapV2Service } from './uniswap-v2.service';
import { UniswapV2MathService } from './uniswap-v2-math.service';

@Module({
  controllers: [SwapController],
  providers: [SwapService, UniswapV2Service, UniswapV2MathService],
})
export class SwapModule {}
