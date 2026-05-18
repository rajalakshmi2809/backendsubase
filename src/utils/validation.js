export function validateExpense(amount, description) {
  if (amount <= 0) {
    return false
  }

  if (description.trim() === '') {
    return false
  }

  return true
}
