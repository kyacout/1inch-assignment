import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BlockchainModule } from './blockchain/blockchain.module';
import { GasPriceModule } from './gas-price/gas-price.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BlockchainModule,
    GasPriceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
