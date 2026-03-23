import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GasPriceService } from './gas-price.service';

@ApiTags('Gas Price')
@Controller('gasPrice')
export class GasPriceController {
  constructor(private readonly gasPriceService: GasPriceService) {}

  @Get()
  getGasPrice() {
    return this.gasPriceService.getGasPrice();
  }
}
