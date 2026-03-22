import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BlockchainService } from '../blockchain/blockchain.service';

@Injectable()
export class GasPriceService implements OnModuleInit, OnModuleDestroy {
  private cachedGasPrice: string | null = null;
  private updatedAt: Date | null = null;
  private intervalId!: NodeJS.Timeout;

  constructor(
    private readonly blockchain: BlockchainService,
    private readonly config: ConfigService,
  ) {}

  onModuleInit() {
    const interval = this.config.get<number>(
      'GAS_PRICE_POLL_INTERVAL_MS',
      5000,
    );
    void this.pollGasPrice();
    this.intervalId = setInterval(() => void this.pollGasPrice(), interval);
  }

  onModuleDestroy() {
    clearInterval(this.intervalId);
  }

  private async pollGasPrice() {
    try {
      const feeData = await this.blockchain.provider.getFeeData();
      this.cachedGasPrice = feeData.gasPrice?.toString() ?? null;
      this.updatedAt = new Date();
    } catch {
      // Log but don't crash — stale data is better than no data
    }
  }

  getGasPrice() {
    if (!this.cachedGasPrice) {
      throw new ServiceUnavailableException('Gas price not yet available');
    }
    return {
      gasPrice: this.cachedGasPrice,
      updatedAt: this.updatedAt!.toISOString(),
    };
  }
}
