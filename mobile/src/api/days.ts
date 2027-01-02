import request from './client';
import type { DayMoment } from '../types';

// Your Arc's days (2027-01-01): the message, the act and the practice that
// belong to each one. Kept only with "save my readings" on.
export function sendMoments(moments: DayMoment[], token: string): Promise<{ kept: number }> {
  return request('/days/keep', { moments }, { token });
}

export function listMyMoments(token: string): Promise<DayMoment[]> {
  return request<DayMoment[]>('/days/moments', undefined, { method: 'GET', token });
}
