import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiParam } from '@nestjs/swagger';
import { SwapService } from './swap.service';
import { ParseEthereumAddressPipe } from '../common/pipes/ethereum-address.pipe';

@ApiTags('Swap')
@Controller('return')
export class SwapController {
  constructor(private readonly swapService: SwapService) {}

  @Get(':fromTokenAddress/:toTokenAddress/:amountIn')
  @ApiParam({
    name: 'fromTokenAddress',
    description: 'ERC-20 token address to sell',
    example: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
  })
  @ApiParam({
    name: 'toTokenAddress',
    description: 'ERC-20 token address to buy',
    example: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  })
  @ApiParam({
    name: 'amountIn',
    description: 'Input amount in wei (smallest unit)',
    example: '1000000000000000000',
  })
  getReturn(
    @Param('fromTokenAddress', ParseEthereumAddressPipe) fromToken: string,
    @Param('toTokenAddress', ParseEthereumAddressPipe) toToken: string,
    @Param('amountIn') amountIn: string,
  ) {
    return this.swapService.getReturn(fromToken, toToken, amountIn);
  }
}
