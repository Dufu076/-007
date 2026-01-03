
import { OracleResult } from '../types.ts';

const SEQUENCE = [
  OracleResult.DA_AN,
  OracleResult.LIU_LIAN,
  OracleResult.SU_XI,
  OracleResult.CHI_KOU,
  OracleResult.XIAO_JI,
  OracleResult.KONG_WANG
];

/**
 * Xiao Liu Ren Double Palace Logic:
 * Body (体宫): (Month + Day - 2) % 6
 * Function (用宫): (Month + Day + Hour - 3) % 6
 */
export function calculateDoubleXiaoLiuRen(month: number, day: number, hourIndex: number): { body: OracleResult, func: OracleResult } {
  // Body: Start from Da An (0), move (Month-1) steps, then (Day-1) steps.
  let bodyIdx = (Number(month) + Number(day) - 2) % 6;
  if (bodyIdx < 0) bodyIdx += 6;
  
  // Function: Start from Body, move (Hour-1) steps.
  let funcIdx = (Number(month) + Number(day) + Number(hourIndex) - 3) % 6;
  if (funcIdx < 0) funcIdx += 6;
  
  return {
    body: SEQUENCE[bodyIdx],
    func: SEQUENCE[funcIdx]
  };
}

// Keep the old one for compatibility if needed, but point to the new logic
export function calculateXiaoLiuRen(month: number, day: number, hourIndex: number): OracleResult {
  return calculateDoubleXiaoLiuRen(month, day, hourIndex).func;
}

export function getCurrentChineseHourIndex(): number {
  const now = new Date();
  const hours = now.getHours();
  if (hours >= 23 || hours < 1) return 1;
  return Math.floor((hours + 1) / 2) + 1;
}
