
import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ShippingService {
  calculate(weight: string, zone: string) {
    if (weight === undefined || weight.trim() === '') {
      throw new BadRequestException('กรุณาระบุน้ำหนัก');
    }

    const parsedWeight = Number(weight);

    if (!Number.isFinite(parsedWeight) || parsedWeight <= 0) {
      throw new BadRequestException('น้ำหนักต้องมากกว่า 0');
    }

    const zoneFees: Record<string, number> = {
      bangkok: 0,
      north: 10,
      south: 25,
    };

    if (!Object.prototype.hasOwnProperty.call(zoneFees, zone)) {
      throw new BadRequestException('เขตพื้นที่ไม่ถูกต้อง');
    }

    const baseFee =
      50 + Math.ceil(Math.max(0, parsedWeight - 1)) * 18;

    const zoneFee = zoneFees[zone];
    const total = baseFee + zoneFee;

    return {
      weight: parsedWeight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}
