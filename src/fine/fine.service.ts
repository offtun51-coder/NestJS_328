
import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class FineService {
  calculate(days: string, type: string) {
    if (days === undefined || days.trim() === '') {
      throw new BadRequestException('กรุณาระบุจำนวนวัน');
    }

    const parsedDays = Number(days);

    if (
      !Number.isFinite(parsedDays) ||
      !Number.isInteger(parsedDays) ||
      parsedDays < 0
    ) {
      throw new BadRequestException('จำนวนวันต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const rates: Record<string, number> = {
      general: 5,
      reserve: 20,
      reference: 50,
    };

    if (!Object.prototype.hasOwnProperty.call(rates, type)) {
      throw new BadRequestException('ประเภทหนังสือไม่ถูกต้อง');
    }

    // 3 วันแรกไม่คิดค่าปรับ
    const chargeableDays = Math.max(0, parsedDays - 3);

    // อัตราค่าปรับ
    const rate = rates[type];

    // ค่าปรับสูงสุดไม่เกิน 500 บาท
    const total = Math.min(500, chargeableDays * rate);

    return {
      days: parsedDays,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}
