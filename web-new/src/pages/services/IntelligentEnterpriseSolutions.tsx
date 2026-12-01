import { Link } from "react-router-dom"
import { Bot, Brain, Zap, Code, Database, LayoutDashboard, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/hooks/use-language"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const useCases = [
  {
    titleKey: "uc1Title" as const,
    descKey: "uc1Desc" as const,
    industry: "Manufacturing",
    metrics: ["85% reduction in manual data entry", "3x faster order processing", "RM 120k annual savings"],
    tech: ["NLP", "RPA", "PostgreSQL", "React"],
  },
  {
    titleKey: "uc2Title" as const,
    descKey: "uc2Desc" as const,
    industry: "E-commerce",
    metrics: ["40% increase in customer satisfaction", "60% fewer support tickets", "24/7 multilingual support"],
    tech: ["LLM", "Vector DB", "WhatsApp API", "Node.js"],
  },
  {
    titleKey: "uc3Title" as const,
    descKey: "uc3Desc" as const,
    industry: "Financial Services",
    metrics: ["99.2% accuracy in document classification", "4hr → 15min processing time", "Full audit trail"],
    tech: ["OCR", "ML Classification", "FastAPI", "Azure"],
  },
]

const features = [
  { icon: Bot, titleKey: "feat1Title" as const, descKey: "feat1Desc" as const },
  { icon: Brain, titleKey: "feat2Title" as const, descKey: "feat2Desc" as const },
  { icon: Zap, titleKey: "feat3Title" as const, descKey: "feat3Desc" as const },
  { icon: Code, titleKey: "feat4Title" as const, descKey: "feat4Desc" as const },
  { icon: Database, titleKey: "feat5Title" as const, descKey: "feat5Desc" as const },
  { icon: LayoutDashboard, titleKey: "feat6Title" as const, descKey: "feat6Desc" as const },
]

const deliverables = [
  { titleKey: "del1Title" as const, descKey: "del1Desc" as const },
  { titleKey: "del2Title" as const, descKey: "del2Desc" as const },
  { titleKey: "del3Title" as const, descKey: "del3Desc" as const },
  { titleKey: "del4Title" as const, descKey: "del4Desc" as const },
]

export function IntelligentEnterpriseSolutionsPage() {
  const { t } = useLanguage()
  const heroRef = useScrollReveal()
  const featuresRef = useScrollReveal()
  const ctaRef = useScrollReveal()

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="py-20 md:py-28 bg-gradient-to-br from-navy via-slate-deep to-navy text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electric/10 via-transparent to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6">
          <Badge variant="electric" className="mb-6 reveal">{t("svcHeroLabel")}</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 reveal reveal-delay-1">
            {t("svc1Title")}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto reveal reveal-delay-2">
            {t("svc1Desc")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 reveal reveal-delay-3">
            <Button asChild variant="electric" size="xl">
              <Link to="/contact">{t("svcGetQuote")}</Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-white/20 text-white hover:bg-white/10">
              <Link to="/pricing">{t("svcViewPricing")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* What We Build */}
      <section ref={featuresRef} className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 reveal">{t("svcCoreEyebrow")}</Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 reveal reveal-delay-1">
              {t("svcCoreTitle")}
            </h2>
          </div>

          <Tabs defaultValue="features" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-8">
              <TabsTrigger value="features">{t("svcFeaturesTab")}</TabsTrigger>
              <TabsTrigger value="useCases">{t("svcUseCasesTab")}</TabsTrigger>
              <TabsTrigger value="deliverables">{t("svcDeliverablesTab")}</TabsTrigger>
            </TabsList>

            <TabsContent value="features" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feat) => (
                  <Card key={feat.titleKey} className="p-6 reveal reveal-delay-1 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 rounded-xl bg-electric/10 flex items-center justify-center mb-4">
                      <feat.icon className="w-6 h-6 text-electric" />
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-2">{t(feat.titleKey)}</h3>
                    <p className="text-muted-foreground">{t(feat.descKey)}</p>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="useCases" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                {useCases.map((uc) => (
                  <Card key={uc.titleKey} className="p-6 reveal reveal-delay-1 hover:shadow-lg transition-shadow border-2 border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs">{uc.industry}</Badge>
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-2">{t(uc.titleKey)}</h3>
                    <p className="text-muted-foreground mb-4">{t(uc.descKey)}</p>
                    <div className="space-y-2 mb-4">
                      {uc.metrics.map((metric, mi) => (
                        <div key={mi} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="text-muted-foreground">{metric}</span>
                        </div>
                      ))}
                    </div>
                    <Separator />
                    <div className="flex flex-wrap gap-1.5">
                      {uc.tech.map((tech, ti) => (
                        <Badge key={ti} variant="outline" className="text-xs">{tech}</Badge>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="deliverables" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {deliverables.map((del) => (
                  <Card key={del.titleKey} className="p-6 reveal reveal-delay-1">
                    <div className="w-10 h-10 rounded-lg bg-electric/10 flex items-center justify-center mb-4">
                      <ChevronRight className="w-5 h-5 text-electric" />
                    </div>
                    <h3 className="text-lg font-heading font-bold mb-2">{t(del.titleKey)}</h3>
                    <p className="text-sm text-muted-foreground">{t(del.descKey)}</p>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{t("svcTechEyebrow")}</Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              {t("svcTechTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("svcTechDesc")}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: "Python", desc: "FastAPI, LangChain, scikit-learn" },
              { label: "TypeScript", desc: "React, Next.js, Node.js" },
              { label: "PostgreSQL", desc: "pgvector, JSONB, TimescaleDB" },
              { label: "Cloud", desc: "AWS, Azure, GCP, Vercel" },
            ].map((stack) => (
              <Card key={stack.label} className="p-4 text-center">
                <div className="font-heading font-bold text-lg mb-1">{stack.label}</div>
                <div className="text-xs text-muted-foreground">{stack.desc}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="py-20 px-6 bg-gradient-to-br from-navy to-slate-deep text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4 reveal">
            {t("svcCtaTitle")}
          </h2>
          <p className="text-white/60 mb-8 reveal reveal-delay-1">
            {t("svcCtaDesc")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal reveal-delay-2">
            <Button asChild variant="electric" size="xl">
              <Link to="/contact">{t("svcCtaBtn1")}</Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-white/20 text-white hover:bg-white/10">
              <Link to="/pricing">{t("svcCtaBtn2")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}