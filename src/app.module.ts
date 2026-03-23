import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { BlockchainModule } from './blockchain/blockchain.module';
import { GasPriceModule } from './gas-price/gas-price.module';
import { SwapModule } from './swap/swap.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BlockchainModule,
    GasPriceModule,
    SwapModule,
  ],
})
export class AppModule {}
