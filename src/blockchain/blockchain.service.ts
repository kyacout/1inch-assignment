import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JsonRpcProvider, Network } from 'ethers';

@Injectable()
export class BlockchainService {
  public readonly provider: JsonRpcProvider;

  constructor(private readonly configService: ConfigService) {
    const rpcUrl = this.configService.getOrThrow<string>('RPC_URL');
    const network = Network.from('mainnet');
    this.provider = new JsonRpcProvider(rpcUrl, network, {
      staticNetwork: network,
    });
  }
}
