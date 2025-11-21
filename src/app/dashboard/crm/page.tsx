import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function CRMPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">CRM & Sponsors</h1>
        <div className="flex items-center gap-2">
          {/* Add Contact Button */}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4 h-full">
        {/* Kanban Column: Prospect */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm text-muted-foreground">Prospect</h3>
            <Badge variant="secondary">3</Badge>
          </div>
          <div className="flex flex-col gap-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-medium">Red Bull</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-xs text-muted-foreground mb-3">Potential Gold Sponsor</p>
                <div className="flex items-center justify-between">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>RB</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">2 days ago</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Kanban Column: Contacted */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm text-muted-foreground">Contacted</h3>
            <Badge variant="secondary">1</Badge>
          </div>
          <div className="flex flex-col gap-3">
             <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-medium">Local Brewery</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-xs text-muted-foreground mb-3">Sent proposal deck</p>
                <div className="flex items-center justify-between">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>LB</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">1 week ago</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Kanban Column: Negotiation */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm text-muted-foreground">Negotiation</h3>
            <Badge variant="secondary">2</Badge>
          </div>
          <div className="flex flex-col gap-3">
             <Card className="cursor-pointer hover:shadow-md transition-shadow border-blue-200 bg-blue-50/50">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-medium">Tech Corp</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-xs text-muted-foreground mb-3">Reviewing contract terms</p>
                <div className="flex items-center justify-between">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>TC</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">Yesterday</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Kanban Column: Signed */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm text-muted-foreground">Signed</h3>
            <Badge variant="secondary">5</Badge>
          </div>
          <div className="flex flex-col gap-3">
             <Card className="cursor-pointer hover:shadow-md transition-shadow border-green-200 bg-green-50/50">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-medium">City Council</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-xs text-muted-foreground mb-3">Grant approved</p>
                <div className="flex items-center justify-between">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback>CC</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-green-600 font-medium">$10,000</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}