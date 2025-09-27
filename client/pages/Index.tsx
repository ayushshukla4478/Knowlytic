import MainLayout from "@/layout/MainLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bookmark, Share2, Star, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function Index() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Array<{ title: string; points: string[] }>>([]);
  const [saved, setSaved] = useState<Record<number, boolean>>({});
  const [bookmarked, setBookmarked] = useState<Record<number, boolean>>({});

  const trending = useMemo(
    () => [
      "AI safety frameworks",
      "Quantum computing basics",
      "Climate change impacts",
      "CRISPR gene editing",
      "Blockchain for supply chain",
      "LLM prompt engineering",
      "Neuroscience of learning",
      "Renewable energy storage",
    ],
    [],
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const demo = params.get("demo");
    if (demo) {
      runSearch("AI safety frameworks");
    }
  }, []);

  const runSearch = (q: string) => {
    setQuery(q);
    const generated = [
      {
        title: `Overview for: ${q}`,
        points: [
          "Key definitions and current landscape",
          "Important sub-topics with quick context",
          "Leading organizations and resources",
        ],
      },
      {
        title: "Latest Insights",
        points: [
          "Recent studies and notable findings",
          "Trends and open challenges",
          "Practical applications and examples",
        ],
      },
      {
        title: "Further Reading",
        points: [
          "Curated sources: papers, blogs, datasets",
          "Seminal works and expert authors",
          "Related topics to explore next",
        ],
      },
    ];
    setResults(generated);
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-border/70 bg-foreground/5 p-4 shadow-sm">
              <div className="flex gap-2">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter your research prompt..."
                  className="h-12 text-base"
                />
                <Button className="h-12 px-6 bg-gradient-to-r from-brand to-brand3 hover:opacity-90 hover:shadow-brandGlow" onClick={() => runSearch(query)}>
                  <Zap className="mr-2 h-4 w-4" /> Search
                </Button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {trending.map((t) => (
                  <button
                    key={t}
                    onClick={() => runSearch(t)}
                    className="text-xs sm:text-sm rounded-full border border-border/60 bg-background/60 px-3 py-1 hover:border-brand/70 hover:shadow-brandGlow transition"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {results.map((r, idx) => (
                <Card key={idx} className="border-border/70 bg-foreground/5">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>{r.title}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost" className={saved[idx] ? "text-brand" : ""} onClick={() => setSaved((s) => ({ ...s, [idx]: !s[idx] }))}>
                        <Star className="mr-1 h-4 w-4" /> Save
                      </Button>
                      <Button size="sm" variant="ghost" className={bookmarked[idx] ? "text-brand" : ""} onClick={() => setBookmarked((s) => ({ ...s, [idx]: !s[idx] }))}>
                        <Bookmark className="mr-1 h-4 w-4" /> Bookmark
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Share2 className="mr-1 h-4 w-4" /> Share
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {r.points.map((p, i) => (
                        <AccordionItem key={i} value={`item-${i}`}>
                          <AccordionTrigger className="text-left">{p}</AccordionTrigger>
                          <AccordionContent>
                            <ul className="list-disc pl-6 text-sm text-foreground/80 space-y-1">
                              <li>Concise explanation with supporting detail.</li>
                              <li>Reference to credible sources where relevant.</li>
                              <li>Follow-up topics or next steps to explore.</li>
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              ))}

              {results.length === 0 && (
                <Card className="border-dashed border-border/70 bg-foreground/5">
                  <CardContent className="py-10 text-center text-foreground/70">
                    Enter a prompt to generate research insights.
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <Card className="border-border/70 bg-foreground/5">
              <CardHeader>
                <CardTitle>Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand to-brand3" />
                  <div>
                    <div className="font-semibold">Ayush Shukla</div>
                    <div className="text-sm text-foreground/70">ayush@example.com</div>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-sm font-semibold">Research history</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["AI safety frameworks", "Renewable energy storage", "CRISPR gene editing"].map((h) => (
                      <Badge key={h} variant="secondary" className="cursor-pointer" onClick={() => runSearch(h)}>
                        {h}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}
