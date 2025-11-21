'use server';

import { createFinanceEntry } from "@/db/queries";
import { revalidatePath } from "next/cache";

export async function addTransaction(formData: FormData) {
  const associationId = Number(formData.get('associationId'));
  const amount = Number(formData.get('amount')) * 100; // Convert to cents
  const type = formData.get('type') as 'income' | 'expense';
  const category = formData.get('category') as string;
  const description = formData.get('description') as string;
  const status = formData.get('status') as 'active' | 'inactive' | 'pending';

  await createFinanceEntry({
    associationId,
    amount,
    type,
    category,
    description,
    status,
  });

  revalidatePath('/dashboard/finance');
}