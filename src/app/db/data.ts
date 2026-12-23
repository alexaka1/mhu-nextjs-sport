import { db } from '@/app/db/db';
import { results, roles } from '@/app/db/schema';
import { user as users } from '../../../auth-schema';
import { and, eq } from 'drizzle-orm/sql/expressions/conditions';
import { captureException } from '@sentry/nextjs';
import { Result, type ResultItem, resultMimeTypeSchema } from '@/app/lib/types';
import * as z from 'zod';
import { desc } from 'drizzle-orm/sql/expressions/select';

const insertResultSchema = z.object({
  key: z.string(),
  result: Result,
  type: resultMimeTypeSchema,
  year: z.number(),
});
type InsertResult = z.infer<typeof insertResultSchema>;

export async function isAdmin(email: string, year: number): Promise<boolean> {
  try {
    const user = await db
      .select({
        id: users.id,
      })
      .from(users)
      .where(eq(users.email, email));
    if (user.length != 1 || user[0] == null) {
      return false;
    }
    const role = await db.select().from(roles).where(eq(roles.userId, user[0].id));
    if (role.length === 0) {
      return false;
    }
    return role.every((u) => u.isAdmin === 1 && (u.roles?.roles.some((r) => r.years.includes(year)) ?? false));
  } catch (e) {
    console.error(e);
    captureException(e);
  }
  return false;
}

export async function deleteResultByKey(key: string): Promise<void> {
  try {
    await db.update(results).set({ isDeleted: true, deletedAt: new Date() }).where(eq(results.key, key));
  } catch (e) {
    console.error(e);
    captureException(e);
  }
}

export async function insertResult({ key, result, type, year }: InsertResult): Promise<void> {
  try {
    console.log(key, result, type, year);
    const parsed = insertResultSchema.parse({ key, result, type, year });
    console.log(parsed);
    await db.insert(results).values(parsed);
  } catch (e) {
    console.error(e);
    captureException(e);
  }
}

export async function getResultItems(sportag: string, year: number): Promise<Array<ResultItem>> {
  try {
    const parsed = Result.safeParse(sportag);
    if (!parsed.success) {
      return [];
    }
    const result = await db
      .select({ key: results.key, result: results.result, type: results.type })
      .from(results)
      .orderBy(desc(results.createdAt))
      .where(and(eq(results.isDeleted, false), eq(results.result, parsed.data), eq(results.year, year)));
    if (result.length === 0) {
      return [];
    }
    return result;
  } catch (e) {
    console.error(e);
    captureException(e);
  }
  return [];
}
