import { insertResult } from '@/app/db/data';
import { type MeetingYearType, type Result, type ResultMimeType } from '@/app/lib/types';
import { revalidatePath } from 'next/cache';

export async function uploadResult(result: {
  key: string;
  result: Result;
  type: ResultMimeType;
  year: MeetingYearType;
}) {
  await insertResult({ ...result, year: parseInt(result.year, 10) });
  revalidatePath(`/${result.year}/eredmenyek`);
}
