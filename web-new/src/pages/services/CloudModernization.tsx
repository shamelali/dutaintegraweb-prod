import { Link } from "react-router-dom"
import { Cloud, Check, ChevronRight, Database, GitBranch, Shield, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/hooks/use-language"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const features = [
  { icon: Cloud, titleKey: "cmFeat1Title" as const, descKey: "cmFeat1Desc" as const },
  { icon: GitBranch, titleKey: "cmFeat2Title" as const, descKey: "cmFeat2Desc" as const },
  { icon: Database, titleKey: "cmFeat3Title" as const, descKey: "cmFeat3Desc" as const },
  { icon: Shield, titleKey: "cmFeat4Title" as const, descKey: "cmFeat4Desc" as const },
  { icon: DollarSign, titleKey: "cmFeat5Title" as const, descKey: "cmFeat5Desc" as const },
  { icon: ChevronRight, titleKey: "cmFeat6Title" as const, descKey: "cmFeat6Desc" as const },
]

const useCases = [
  {
    titleKey: "cmUc1Title" as const,
    descKey: "cmUc1Desc" as const,
    industry: "Manufacturing",
    metrics: ["60% infra cost reduction", "Zero-downtime migration", "SOC 2 Type II achieved"],
    tech: ["AWS", "EKS", "RDS", "Terraform"],
  },
  {
    titleKey: "cmUc2Title" as const,
    descKey: "cmUc2Desc" as const,
    industry: "Financial Services",
    metrics: ["BNM compliance met", "Multi-region DR", "99.99% availability"],
    tech: ["Azure", "AKS", "Cosmos DB", "Policy-as-Code"],
  },
  {
    titleKey: "cmUc3Title" as const,
    descKey: "cmUc3Desc" as const,
    industry: "E-commerce",
    metrics: ["10x scale during 11.11", "Sub-100ms latency", "Auto-scaling configured"],
    tech: ["GCP", "GKE", "Cloud SQL", "Cloud CDN"],
  },
]

const phases = [
  { num: 1, titleKey: "cmPhase1Title" as const, descKey: "cmPhase1Desc" as const },
  { num: 2, titleKey: "cmPhase2Title" as const, descKey: "cmPhase2Desc" as const },
  { num: 3, titleKey: "cmPhase3Title" as const, descKey: "cmPhase3Desc" as const },
  { num: 4, titleKey: "cmPhase4Title" as const, descKey: "cmPhase4Desc" as const },
]

export function CloudModernizationPage() {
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
            {t("svc3Title")}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto reveal reveal-delay-2">
            {t("svc3Desc")}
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
              <TabsTrigger value="phases">{t("cmPhasesTab")}</TabsTrigger>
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

            <TabsContent value="phases" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {phases.map((phase) => (
                  <Card key={phase.titleKey} className="p-6 reveal reveal-delay-1 text-center">
                    <div className="w-14 h-14 rounded-full bg-electric/10 text-electric font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                      {phase.num}
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-2">{t(phase.titleKey)}</h3>
                    <p className="text-muted-foreground">{t(phase.descKey)}</p>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Cloud Providers */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{t("svcTechEyebrow")}</Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              {t("cmProvidersTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("cmProvidersDesc")}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: "AWS",
                desc: "EKS, RDS, Lambda, CloudFront, Control Tower",
                bestFor: "Kubernetes, serverless, global scale",
              },
              {
                name: "Azure",
                desc: "AKS, Cosmos DB, Functions, Arc, Policy",
                bestFor: "Hybrid, Microsoft shops, compliance",
              },
              {
                name: "Google Cloud",
                desc: "GKE, Cloud SQL, Run, Vertex AI, CDN",
                bestFor: "Data/AI, containers, edge caching",
              },
            ].map((provider) => (
              <Card key={provider.name} className="p-6 text-center hover:shadow-lg transition-shadow border-2 border-border">
                <div className="text-3xl font-heading font-bold text-electric mb-2">{provider.name}</div>
                <div className="text-sm text-muted-foreground mb-3">{provider.desc}</div>
                <Badge variant="outline" className="text-xs">{provider.bestFor}</Badge>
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