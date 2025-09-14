
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-0px)] bg-background">
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm text-muted-foreground">
            AI-powered • Shorts Generator
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Create viral YouTube Shorts in minutes
          </h1>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            Generate script, voiceover-ready captions, and on-brand visuals with one
            click. Built with shadcn/ui and Next.js.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/create">Start creating</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/home">Go to dashboard</Link>
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium">Script to Short</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Provide a topic or prompt and get a tight, viral-ready script.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium">Auto Captions</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Bold, kinetic subtitles optimized for retention and clarity.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium">Smart B-Roll</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Suggests visuals and stock cuts tailored to your topic.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium">Brand-safe</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Apply consistent fonts, colors, and watermark in one place.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-t bg-muted/20">
        <div className="container mx-auto px-4 py-10 text-center">
          <p className="text-sm text-muted-foreground">
            Ready to try it? Create your first Short now.
          </p>
          <div className="mt-4">
            <Button asChild size="lg">
              <Link href="/create">New Short</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
