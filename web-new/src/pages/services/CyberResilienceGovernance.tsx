import { Link } from "react-router-dom"
import { Shield, FileText, UserCheck, AlertTriangle, GraduationCap, Clock, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/hooks/use-language"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const features = [
  { icon: FileText, titleKey: "crgFeat1Title" as const, descKey: "crgFeat1Desc" as const },
  { icon: AlertTriangle, titleKey: "crgFeat2Title" as const, descKey: "crgFeat2Desc" as const },
  { icon: Shield, titleKey: "crgFeat3Title" as const, descKey: "crgFeat3Desc" as const },
  { icon: UserCheck, titleKey: "crgFeat4Title" as const, descKey: "crgFeat4Desc" as const },
  { icon: Clock, titleKey: "crgFeat5Title" as const, descKey: "crgFeat5Desc" as const },
  { icon: GraduationCap, titleKey: "crgFeat6Title" as const, descKey: "crgFeat6Desc" as const },
]

const useCases = [
  {
    titleKey: "crgUc1Title" as const,
    descKey: "crgUc1Desc" as const,
    industry: "Healthcare",
    metrics: ["PDPA compliant in 60 days", "Zero breaches in 2 years", "BNM audit passed"],
    tech: ["Varonis", "Microsoft Purview", "Defender", "Sentinel"],
  },
  {
    titleKey: "crgUc2Title" as const,
    descKey: "crgUc2Desc" as const,
    industry: "Financial Services",
    metrics: ["ISO 27001 certified", "PCI DSS Level 1", "BNM RMiT compliant"],
    tech: ["FortiGate", "CrowdStrike", "Splunk", "Terraform"],
  },
  {
    titleKey: "crgUc3Title" as const,
    descKey: "crgUc3Desc" as const,
    industry: "E-commerce",
    metrics: ["GDPR ready for cross-border", "WAF blocks 10k attacks/day", "SOC 2 Type II"],
    tech: ["Cloudflare", "Wiz", "PagerDuty", "GitLab"],
  },
]

const frameworks = [
  { name: "PDPA 2010", descKey: "crgFw1Desc" as const, statusKey: "crgFw1Status" as const },
  { name: "BNM RMiT", descKey: "crgFw2Desc" as const, statusKey: "crgFw2Status" as const },
  { name: "ISO 27001", descKey: "crgFw3Desc" as const, statusKey: "crgFw3Status" as const },
  { name: "PCI DSS", descKey: "crgFw4Desc" as const, statusKey: "crgFw4Status" as const },
  { name: "SOC 2", descKey: "crgFw5Desc" as const, statusKey: "crgFw5Status" as const },
  { name: "NIST CSF", descKey: "crgFw6Desc" as const, statusKey: "crgFw6Status" as const },
]

const continuousServices = [
  { icon: Shield, titleKey: "crgSvc1Title" as const, descKey: "crgSvc1Desc" as const },
  { icon: AlertTriangle, titleKey: "crgSvc2Title" as const, descKey: "crgSvc2Desc" as const },
  { icon: Clock, titleKey: "crgSvc3Title" as const, descKey: "crgSvc3Desc" as const },
  { icon: FileText, titleKey: "crgSvc4Title" as const, descKey: "crgSvc4Desc" as const },
]

export function CyberResilienceGovernancePage() {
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
            {t("svc4Title")}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto reveal reveal-delay-2">
            {t("svc4Desc")}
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
              <TabsTrigger value="frameworks">{t("crgFrameworksTab")}</TabsTrigger>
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

            <TabsContent value="frameworks" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {frameworks.map((fw) => (
                  <Card key={fw.name} className="p-6 reveal reveal-delay-1 border-2 border-border">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-heading font-bold">{fw.name}</h3>
                      <Badge variant="electric">{t(fw.statusKey)}</Badge>
                    </div>
                    <p className="text-muted-foreground mb-4">{t(fw.descKey)}</p>
                    <Button asChild variant="outline" size="sm">
                      <Link to="/contact">{t("crgFrameworkCta")}</Link>
                    </Button>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Continuous Protection */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{t("crgContinuousEyebrow")}</Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              {t("crgContinuousTitle")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("crgContinuousDesc")}
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {continuousServices.map((svc) => (
              <Card key={svc.titleKey} className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-electric/10 flex items-center justify-center mx-auto mb-4">
                  <svc.icon className="w-6 h-6 text-electric" />
                </div>
                <h3 className="font-heading font-bold mb-2">{t(svc.titleKey)}</h3>
                <p className="text-sm text-muted-foreground">{t(svc.descKey)}</p>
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