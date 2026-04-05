export const MOCK_TRANSACTIONS = [
  { id: '1', category: 'Food', amount: 5000, date: '2026-03-01', description: 'Monthly groceries' },
  { id: '2', category: 'Travel', amount: 8000, date: '2026-03-05', description: 'Flight tickets' },
  { id: '3', category: 'Shopping', amount: 3000, date: '2026-03-10', description: 'New clothes' },
  { id: '4', category: 'Food', amount: 2000, date: '2026-04-01', description: 'Restaurant dinner' },
  { id: '5', category: 'Travel', amount: 4000, date: '2026-04-02', description: 'Hotel booking' },
  { id: '6', category: 'Bills', amount: 1500, date: '2026-03-15', description: 'Electricity bill' },
  { id: '7', category: 'Entertainment', amount: 1200, date: '2026-04-10', description: 'Movie night' },
  { id: '8', category: 'Healthcare', amount: 2500, date: '2026-03-20', description: 'Doctor visit' },
  { id: '9', category: 'Education', amount: 10000, date: '2026-04-05', description: 'Course enrollment' },
  { id: '10', category: 'Shopping', amount: 4500, date: '2026-03-25', description: 'Electronics' }
];

export const fetchMockTransactions = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...MOCK_TRANSACTIONS]), 500);
  });
};