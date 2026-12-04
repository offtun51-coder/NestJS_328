
import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  calculate(units: string, type: string) {
    if (units === undefined || units.trim() === '') {
      throw new BadRequestException('กรุณาระบุจำนวนหน่วยไฟฟ้า');
    }

    const parsedUnits = Number(units);

    if (
      !Number.isFinite(parsedUnits) ||
      !Number.isInteger(parsedUnits) ||
      parsedUnits < 0
    ) {
      throw new BadRequestException(
        'จำนวนหน่วยต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
      );
    }

    const serviceCharges: Record<string, number> = {
      residential: 40,
      business: 90,
    };

    if (!Object.prototype.hasOwnProperty.call(serviceCharges, type)) {
      throw new BadRequestException('ประเภทผู้ใช้ไฟฟ้าไม่ถูกต้อง');
    }

    let energyCharge: number;

    if (parsedUnits <= 150) {
      energyCharge = parsedUnits * 3;
    } else {
      energyCharge = 150 * 3 + (parsedUnits - 150) * 4;
    }

    const serviceCharge = serviceCharges[type];
    const total = Math.round(energyCharge + serviceCharge);

    return {
      units: parsedUnits,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}
