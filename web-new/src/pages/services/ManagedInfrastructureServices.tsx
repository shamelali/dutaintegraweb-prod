import { Link } from "react-router-dom"
import { Monitor, HardDrive, Server, Shield, Wifi, BarChart2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/hooks/use-language"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const features = [
  { icon: Monitor, titleKey: "miFeat1Title" as const, descKey: "miFeat1Desc" as const },
  { icon: Wifi, titleKey: "miFeat2Title" as const, descKey: "miFeat2Desc" as const },
  { icon: Server, titleKey: "miFeat3Title" as const, descKey: "miFeat3Desc" as const },
  { icon: HardDrive, titleKey: "miFeat4Title" as const, descKey: "miFeat4Desc" as const },
  { icon: Shield, titleKey: "miFeat5Title" as const, descKey: "miFeat5Desc" as const },
  { icon: BarChart2, titleKey: "miFeat6Title" as const, descKey: "miFeat6Desc" as const },
]

const useCases = [
  {
    titleKey: "miUc1Title" as const,
    descKey: "miUc1Desc" as const,
    industry: "Professional Services",
    metrics: ["99.9% uptime achieved", "<15min avg response time", "Zero data loss in 3 years"],
    tech: ["RMM", "Veeam", "Meraki", "Microsoft 365"],
  },
  {
    titleKey: "miUc2Title" as const,
    descKey: "miUc2Desc" as const,
    industry: "Manufacturing",
    metrics: ["40% reduction in IT tickets", "Hardware lifecycle automated", "ISO 27001 aligned"],
    tech: ["Intune", "Autotask", "FortiGate", "Proxmox"],
  },
  {
    titleKey: "miUc3Title" as const,
    descKey: "miUc3Desc" as const,
    industry: "E-commerce",
    metrics: ["Black Friday zero downtime", "Auto-scaling configured", "PCI DSS compliant"],
    tech: ["AWS", "Cloudflare", "Terraform", "Datadog"],
  },
]

const tiers = [
  {
    nameKey: "miTier1Name" as const,
    price: "RM 1,200",
    period: "/month",
    features: ["miTier1F1", "miTier1F2", "miTier1F3", "miTier1F4"] as const,
    ctaKey: "miTier1Cta" as const,
  },
  {
    nameKey: "miTier2Name" as const,
    price: "RM 2,800",
    period: "/month",
    features: ["miTier2F1", "miTier2F2", "miTier2F3", "miTier2F4", "miTier2F5"] as const,
    ctaKey: "miTier2Cta" as const,
    popular: true,
  },
  {
    nameKey: "miTier3Name" as const,
    price: "RM 5,500",
    period: "/month",
    features: ["miTier3F1", "miTier3F2", "miTier3F3", "miTier3F4", "miTier3F5", "miTier3F6"] as const,
    ctaKey: "miTier3Cta" as const,
  },
]

export function ManagedInfrastructureServicesPage() {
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
            {t("svc2Title")}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto reveal reveal-delay-2">
            {t("svc2Desc")}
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
              <TabsTrigger value="tiers">{t("svcTiersTab")}</TabsTrigger>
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

            <TabsContent value="tiers" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                {tiers.map((tier) => (
                  <Card key={tier.nameKey} className={`p-6 reveal reveal-delay-1 ${tier.popular ? "border-2 border-electric relative" : ""}`}>
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge variant="electric" className="text-xs">{t("miTierPopular")}</Badge>
                      </div>
                    )}
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-heading font-bold">{t(tier.nameKey)}</h3>
                      <div className="flex items-baseline justify-center gap-1 mt-2">
                        <span className="text-4xl font-heading font-bold text-electric">{tier.price}</span>
                        <span className="text-muted-foreground">{tier.period}</span>
                      </div>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                          <span className="text-muted-foreground">{t(feat)}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant={tier.popular ? "electric" : "outline"} className="w-full">
                      <Link to="/contact">{t(tier.ctaKey)}</Link>
                    </Button>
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
              { label: "ConnectWise", desc: "RMM & PSA" },
              { label: "Veeam", desc: "Backup & DR" },
              { label: "Meraki", desc: "Network Mgmt" },
              { label: "Microsoft 365", desc: "Identity & Prod" },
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