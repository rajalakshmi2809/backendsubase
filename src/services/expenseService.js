import { supabase } from '../supabaseClient'

export async function getExpenses() {
  const { data, error } =
    await supabase
      .from('expenses')
      .select('*')

  return { data, error }
}

export async function addExpense(expenseData) {
  const { data, error } = await supabase
    .from('expenses')
    .insert([expenseData])

  return { data, error }
}
