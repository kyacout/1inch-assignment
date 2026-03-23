import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { getAddress } from 'ethers';

@Injectable()
export class ParseEthereumAddressPipe implements PipeTransform {
  transform(value: string): string {
    try {
      return getAddress(value);
    } catch {
      throw new BadRequestException(`Invalid Ethereum address: ${value}`);
    }
  }
}
