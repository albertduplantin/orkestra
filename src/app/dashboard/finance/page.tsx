import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowUpRight, ArrowDownLeft, DollarSign } from "lucide-react";
import { AddTransactionDialog } from "@/components/finance/add-transaction-dialog";
import { getFinanceEntries, getUserAssociations } from "@/db/queries";
import { auth } from "@clerk/nextjs/server";

export default async function FinancePage() {
  const { userId } = await auth();
  if (!userId) return null;

  const associations = await getUserAssociations(userId);
  const activeAssociation = associations[0]; // TODO: Get from context/url
  
  if (!activeAssociation) {
    return <div>Please create an association first.</div>;
  }

  const transactions = await getFinanceEntries(activeAssociation.id);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const totalBalance = transactions.reduce((acc: number, curr: any) => {
    return curr.type === 'income' ? acc + curr.amount : acc - curr.amount;
  }, 0);

  const income = transactions
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .filter((t: any) => t.type === 'income')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .reduce((acc: number, curr: any) => acc + curr.amount, 0);

  const expenses = transactions
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .filter((t: any) => t.type === 'expense')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .reduce((acc: number, curr: any) => acc + curr.amount, 0);

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Finance</h1>
        <div className="flex items-center gap-2">
          <AddTransactionDialog associationId={activeAssociation.id} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalBalance / 100).toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Current Balance
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Income</CardTitle>
            <ArrowDownLeft className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+${(income / 100).toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Total Income
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expenses</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">-${(expenses / 100).toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Total Expenses
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {transactions.map((t: any) => (
                <TableRow key={t.id}>
                  <TableCell className="font-medium">{t.description}</TableCell>
                  <TableCell className="capitalize">{t.category}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      t.status === 'active' ? "bg-green-50 text-green-700 border-green-200" : ""
                    }>
                      {t.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(t.date).toLocaleDateString()}</TableCell>
                  <TableCell className={`text-right ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {t.type === 'income' ? '+' : '-'}${ (t.amount / 100).toFixed(2) }
                  </TableCell>
                </TableRow>
              ))}
              {transactions.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    No transactions found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}