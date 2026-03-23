import { Controller, Get, Param } from '@nestjs/common';
import { SwapService } from './swap.service';
import { ParseEthereumAddressPipe } from '../common/pipes/ethereum-address.pipe';

@Controller('return')
export class SwapController {
  constructor(private swapService: SwapService) {}

  @Get(':fromTokenAddress/:toTokenAddress/:amountIn')
  getReturn(
    @Param('fromTokenAddress', ParseEthereumAddressPipe) fromToken: string,
    @Param('toTokenAddress', ParseEthereumAddressPipe) toToken: string,
    @Param('amountIn') amountIn: string,
  ) {
    return this.swapService.getReturn(fromToken, toToken, amountIn);
  }
}
