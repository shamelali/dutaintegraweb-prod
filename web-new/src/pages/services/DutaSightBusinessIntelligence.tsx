import { Link } from "react-router-dom"
import { BarChart3, TrendingUp, AlertCircle, FileText, Zap, Users, Check, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/hooks/use-language"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const features = [
  { icon: BarChart3, titleKey: "dsFeat1Title" as const, descKey: "dsFeat1Desc" as const },
  { icon: TrendingUp, titleKey: "dsFeat2Title" as const, descKey: "dsFeat2Desc" as const },
  { icon: AlertCircle, titleKey: "dsFeat3Title" as const, descKey: "dsFeat3Desc" as const },
  { icon: FileText, titleKey: "dsFeat4Title" as const, descKey: "dsFeat4Desc" as const },
  { icon: Zap, titleKey: "dsFeat5Title" as const, descKey: "dsFeat5Desc" as const },
  { icon: Users, titleKey: "dsFeat6Title" as const, descKey: "dsFeat6Desc" as const },
]

const useCases = [
  {
    titleKey: "dsUc1Title" as const,
    descKey: "dsUc1Desc" as const,
    industry: "Manufacturing",
    metrics: ["15% reduction in inventory costs", "3-day faster month-end close", "RM 2.3M cash flow improvement"],
    tech: ["PostgreSQL", "Metabase", "dbt", "Airflow"],
  },
  {
    titleKey: "dsUc2Title" as const,
    descKey: "dsUc2Desc" as const,
    industry: "Professional Services",
    metrics: ["90% utilization visibility", "RM 500k revenue recovery", "Zero billing disputes"],
    tech: ["BigQuery", "Looker", "Fivetran", "Jira"],
  },
  {
    titleKey: "dsUc3Title" as const,
    descKey: "dsUc3Desc" as const,
    industry: "Retail",
    metrics: ["22% sales lift from insights", "Stockout reduced 60%", "Daily exec brief automated"],
    tech: ["Snowflake", "Tableau", "Stitch", "Slack"],
  },
]

const kpiCategories = [
  { category: "Finance", kpis: ["Revenue", "Gross Margin", "EBITDA", "Cash Flow", "AR Aging", "AP Aging", "Burn Rate", "Runway"] },
  { category: "Sales", kpis: ["Pipeline", "Win Rate", "Cycle Time", "ACV", "NRR", "Churn", "Expansion", "Quota Attainment"] },
  { category: "Operations", kpis: ["Utilization", "On-Time Delivery", "Defect Rate", "Capacity", "Lead Time", "Throughput", "OEE", "SLA Breach"] },
  { category: "People", kpis: ["Headcount", "Attrition", "eNPS", "Training Hours", "Billable %", "Bench Cost", "Time to Fill", "Promotion Rate"] },
]

const steps = [
  { num: 1, icon: Database, titleKey: "dsStep1Title" as const, descKey: "dsStep1Desc" as const },
  { num: 2, icon: Zap, titleKey: "dsStep2Title" as const, descKey: "dsStep2Desc" as const },
  { num: 3, icon: BarChart3, titleKey: "dsStep3Title" as const, descKey: "dsStep3Desc" as const },
  { num: 4, icon: FileText, titleKey: "dsStep4Title" as const, descKey: "dsStep4Desc" as const },
]

export function DutaSightBusinessIntelligencePage() {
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
            {t("svc5Title")}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto reveal reveal-delay-2">
            {t("svc5Desc")}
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

      {/* Features */}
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
              <TabsTrigger value="kpis">{t("dsKpisTab")}</TabsTrigger>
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

            <TabsContent value="kpis" className="space-y-8">
              <div className="grid md:grid-cols-4 gap-6">
                {kpiCategories.map((cat) => (
                  <Card key={cat.category} className="p-6 reveal reveal-delay-1">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-electric/10 flex items-center justify-center">
                        <BarChart3 className="w-4 h-4 text-electric" />
                      </div>
                      <h3 className="font-heading font-bold text-lg">{cat.category}</h3>
                    </div>
                    <ul className="space-y-2">
                      {cat.kpis.map((kpi, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="w-3.5 h-3.5 text-electric shrink-0" />
                          <span>{kpi}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{t("dsHowEyebrow")}</Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              {t("dsHowTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("dsHowDesc")}
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step) => (
              <Card key={step.titleKey} className="p-6 text-center reveal reveal-delay-1">
                <div className="w-14 h-14 rounded-full bg-electric/10 text-electric font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                  {step.num}
                </div>
                <div className="w-10 h-10 rounded-xl bg-electric/10 flex items-center justify-center mx-auto mb-3">
                  <step.icon className="w-5 h-5 text-electric" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">{t(step.titleKey)}</h3>
                <p className="text-muted-foreground">{t(step.descKey)}</p>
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