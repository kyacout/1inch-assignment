import { Injectable } from '@nestjs/common';
import { Contract } from 'ethers';
import { BlockchainService } from '../blockchain/blockchain.service';
import { UNISWAP_V2_FACTORY } from '../common/constants/addresses';

const FACTORY_ABI = [
  'function getPair(address,address) view returns (address)',
];
const PAIR_ABI = [
  'function getReserves() view returns (uint112, uint112, uint32)',
  'function token0() view returns (address)',
  'function token1() view returns (address)',
];

@Injectable()
export class UniswapV2Service {
  private readonly factory: Contract;

  constructor(private readonly blockchain: BlockchainService) {
    this.factory = new Contract(
      UNISWAP_V2_FACTORY,
      FACTORY_ABI,
      this.blockchain.provider,
    );
  }

  async getPairAddress(tokenA: string, tokenB: string): Promise<string> {
    return this.factory.getPair(tokenA, tokenB) as Promise<string>;
  }

  async getReserves(pairAddress: string, tokenA: string) {
    const pair = new Contract(pairAddress, PAIR_ABI, this.blockchain.provider);
    const [reserve0, reserve1] = (await pair.getReserves()) as [
      bigint,
      bigint,
      bigint,
    ];
    const token0 = (await pair.token0()) as string;

    // reserves are ordered by token0/token1 not by input order
    const [reserveA, reserveB]: [bigint, bigint] =
      token0.toLowerCase() === tokenA.toLowerCase()
        ? [reserve0, reserve1]
        : [reserve1, reserve0];

    return { reserveA, reserveB };
  }
}
