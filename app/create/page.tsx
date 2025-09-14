"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Sparkles, Wand2, Loader2 } from "lucide-react";

export default function CreatePage() {
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    setGenerating(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        const n = Math.min(100, p + 10);
        if (n === 100) {
          clearInterval(interval);
          setGenerating(false);
        }
        return n;
      });
    }, 300);
  };

  return (
    <main className="container mx-auto min-h-[calc(100vh-0px)] px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Create a Short</h1>
          <p className="text-sm text-muted-foreground">Describe your idea and let AI do the rest</p>
        </div>
        <Button size="sm" variant="outline">
          <Sparkles className="mr-2 size-4" /> Examples
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Prompt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic or title</Label>
              <Input id="topic" placeholder="e.g. 3 habits that changed my life" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brief">Brief description</Label>
              <Textarea id="brief" placeholder="What should the Short cover?" rows={5} />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Duration</Label>
                <Select defaultValue="45">
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30s</SelectItem>
                    <SelectItem value="45">45s</SelectItem>
                    <SelectItem value="60">60s</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Style</Label>
                <Select defaultValue="educational">
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="story">Storytelling</SelectItem>
                    <SelectItem value="educational">Educational</SelectItem>
                    <SelectItem value="listicle">Listicle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Energy</Label>
                <Slider defaultValue={[70]} step={5} max={100} />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-md border p-3">
              <div className="space-y-0.5">
                <Label htmlFor="captions">Auto captions</Label>
                <p className="text-xs text-muted-foreground">Generate kinetic captions automatically</p>
              </div>
              <Switch id="captions" defaultChecked />
            </div>

            <div className="flex items-center gap-3">
              <Button disabled={generating} onClick={handleGenerate}>
                {generating ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" /> Generating
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 size-4" /> Generate script
                  </>
                )}
              </Button>
              <Button variant="outline">Clear</Button>
            </div>

            {generating || progress > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Processing</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
            ) : null}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[9/16] w-full rounded-md bg-muted" />
              <div className="mt-3 flex items-center gap-2">
                <Button size="sm" className="flex-1">Play</Button>
                <Button size="sm" variant="outline" className="flex-1">Render</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Output</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="script">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="script">Script</TabsTrigger>
                  <TabsTrigger value="captions">Captions</TabsTrigger>
                  <TabsTrigger value="shots">Shots</TabsTrigger>
                </TabsList>
                <TabsContent value="script" className="mt-3">
                  <div className="rounded-md border p-3 text-sm text-muted-foreground">
                    The generated script will appear here.
                  </div>
                </TabsContent>
                <TabsContent value="captions" className="mt-3">
                  <div className="rounded-md border p-3 text-sm text-muted-foreground">
                    Kinetic captions preview will appear here.
                  </div>
                </TabsContent>
                <TabsContent value="shots" className="mt-3">
                  <div className="rounded-md border p-3 text-sm text-muted-foreground">
                    Shot list and B-roll suggestions will appear here.
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}


