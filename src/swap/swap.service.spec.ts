import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ZeroAddress } from 'ethers';
import { SwapService } from './swap.service';
import { UniswapV2Service } from './uniswap-v2.service';
import { UniswapV2MathService } from './uniswap-v2-math.service';

describe('SwapService', () => {
  let service: SwapService;
  let uniswapV2: jest.Mocked<UniswapV2Service>;
  let math: UniswapV2MathService;

  const TOKEN_A = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';
  const TOKEN_B = '0xdAC17F958D2ee523a2206206994597C13D831ec7';
  const PAIR = '0x1234567890123456789012345678901234567890';

  beforeEach(() => {
    math = new UniswapV2MathService();
    uniswapV2 = {
      getPairAddress: jest.fn(),
      getReserves: jest.fn(),
    } as unknown as jest.Mocked<UniswapV2Service>;

    service = new SwapService(uniswapV2, math);
  });

  it('should reject same token swap', async () => {
    await expect(service.getReturn(TOKEN_A, TOKEN_A, '1000')).rejects.toThrow(
      BadRequestException,
    );
  });

  it('should return amount for direct pair', async () => {
    uniswapV2.getPairAddress.mockResolvedValue(PAIR);
    uniswapV2.getReserves.mockResolvedValue({
      reserveA: 1000000000000n,
      reserveB: 1000000000000000000000n,
    });

    const result = await service.getReturn(TOKEN_A, TOKEN_B, '1000000');

    expect(result.amountOut).toBeDefined();
    expect(BigInt(result.amountOut) > 0n).toBe(true);
    expect(uniswapV2.getPairAddress).toHaveBeenCalledWith(TOKEN_A, TOKEN_B); // eslint-disable-line @typescript-eslint/unbound-method
  });

  it('should route through WETH when no direct pair', async () => {
    // First call (direct pair) returns zero, next two (WETH hops) return pairs
    uniswapV2.getPairAddress
      .mockResolvedValueOnce(ZeroAddress)
      .mockResolvedValueOnce(PAIR)
      .mockResolvedValueOnce(PAIR);
    uniswapV2.getReserves.mockResolvedValue({
      reserveA: 1000000000000n,
      reserveB: 1000000000000000000000n,
    });

    const result = await service.getReturn(TOKEN_A, TOKEN_B, '1000000');

    expect(result.amountOut).toBeDefined();
    expect(uniswapV2.getPairAddress).toHaveBeenCalledTimes(3); // eslint-disable-line @typescript-eslint/unbound-method
  });

  it('should throw NotFoundException when no route exists', async () => {
    uniswapV2.getPairAddress.mockResolvedValue(ZeroAddress);

    await expect(
      service.getReturn(TOKEN_A, TOKEN_B, '1000000'),
    ).rejects.toThrow(NotFoundException);
  });
});
