import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Billing & Subscription</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Free Plan */}
        <Card>
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <CardDescription>For small community festivals.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$0<span className="text-sm font-normal text-muted-foreground">/month</span></div>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500" /> 1 Association
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500" /> Basic Finance
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500" /> Up to 5 Members
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="outline" disabled>Current Plan</Button>
          </CardFooter>
        </Card>

        {/* Pro Plan */}
        <Card className="border-primary shadow-md">
          <CardHeader>
            <CardTitle>Pro Festival</CardTitle>
            <CardDescription>For growing organizations.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$49<span className="text-sm font-normal text-muted-foreground">/month</span></div>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-green-500" /> Unlimited Associations
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-green-500" /> Advanced Finance & Reports
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-green-500" /> CRM & Sponsor Tracking
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-green-500" /> AI Meeting Minutes
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <form action="/api/stripe/checkout" method="POST" className="w-full">
              <Button className="w-full" type="submit">Upgrade to Pro</Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}