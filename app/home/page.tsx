"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <main className="min-h-[calc(100vh-0px)] container mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Your Shorts</h1>
          <p className="text-sm text-muted-foreground">Manage drafts, renders, and analytics</p>
        </div>
        <Button asChild>
          <Link href="/create">New Short</Link>
        </Button>
      </div>

      <Tabs defaultValue="all" className="mt-6">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="drafts">Drafts</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
        </TabsList>
        <div className="mt-4 flex items-center gap-3">
          <Input placeholder="Search shorts..." className="max-w-xs" />
          <Button variant="outline">Filters</Button>
        </div>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <Card key={idx} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <CardTitle className="line-clamp-1">Viral Hook Idea #{idx + 1}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="aspect-[9/16] w-full rounded-md bg-muted" />
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">0:45</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Draft</Badge>
                      <Badge>AI</Badge>
                    </div>
                  </div>
                  <Separator className="my-3" />
                  <div className="flex items-center gap-2">
                    <Button asChild size="sm">
                      <Link href="/create">Edit</Link>
                    </Button>
                    <Button variant="outline" size="sm">Render</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="drafts" className="mt-6">
          <p className="text-sm text-muted-foreground">No drafts yet.</p>
        </TabsContent>
        <TabsContent value="published" className="mt-6">
          <p className="text-sm text-muted-foreground">No published shorts yet.</p>
        </TabsContent>
      </Tabs>
    </main>
  );
}

