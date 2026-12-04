export function formatBDT(amount: number): string {
  return `BDT ${amount.toLocaleString('en-US')}`;
}

export function getPlanDisplayLabel(planType: 'trial' | 'monthly' | 'three-month' | 'student'): string {
  switch (planType) {
    case 'trial':
      return 'One-visit trial pass';
    case 'monthly':
      return 'Monthly membership';
    case 'three-month':
      return '3-month membership';
    case 'student':
      return 'Student rate (with ID)';
  }
}
