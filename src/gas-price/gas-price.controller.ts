import { Controller, Get } from '@nestjs/common';
import { GasPriceService } from './gas-price.service';

@Controller('gasPrice')
export class GasPriceController {
  constructor(private readonly gasPriceService: GasPriceService) {}

  @Get()
  getGasPrice() {
    return this.gasPriceService.getGasPrice();
  }
}
