import { Link } from 'react-router-dom'
import { ArrowRight, Check, Minus } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, FaqList, PageHero, SectionHead } from '@/components/sections/common'
import { LaunchHero } from '@/components/illustrations/HeroLibrary2'
import { AssessmentReview } from '@/components/illustrations/SpotLibraryJwithkp'
import { StartupLaunchKit, PartTimeItHead, FreeCall30, BusinessHoursSupport } from '@/components/illustrations/SpotLibraryJwithkp2'
import { MigrationCutover } from '@/components/illustrations/SpotLibraryITSvc2'
import { QuotationPricing } from '@/components/illustrations/SpotLibraryOps'
import { consultancyPackages, packageComparison, packageFaq, packageProcess } from '@/content/packages'

const PACKAGE_SPOTS = [AssessmentReview, StartupLaunchKit, PartTimeItHead]
const packageCta = (id: string) => `/contact?intent=call&service=${id}#enquiry`
const PROCESS_SPOTS = [FreeCall30, QuotationPricing, MigrationCutover, BusinessHoursSupport]

export default function ConsultancyPackages() {
  return (
    <Layout>
      <PageHero
        eyebrow="IT Consultancy Packages"
        title="IT Solutions That Fit"
        accent="Your Business"
        lead="Clear, structured consultancy packages for assessments, day-one startup IT setup and ongoing managed IT administration — with written scope, transparent exclusions and no proprietary-platform lock-in (the Managed IT Retainer has an agreed initial term defined in your written proposal)."
        crumbs={[{ label: 'Services', to: '/services' }, { label: 'IT Consultancy Packages' }]}
        visual={<LaunchHero className="w-full" />}
      >
        <Button asChild size="lg">
          <Link to="/contact?intent=call&service=it-infrastructure-assessment#enquiry">
            Book a free call <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="onDark">
          <Link to="/it-cost-estimator">Estimate IT Cost</Link>
        </Button>
      </PageHero>

      {/* Three Package Overview Cards */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Packages" title="Three structured ways" accent="to engage">
            Choose a one-time assessment, a day-one startup setup or ongoing business-hours IT management.
          </SectionHead>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {consultancyPackages.map((pkg) => (
              <Card key={pkg.id} className="flex flex-col">
                <CardContent className="flex h-full flex-col">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="h-12 w-12" aria-hidden="true">
                      {(() => {
                        const PkgSpot = PACKAGE_SPOTS[consultancyPackages.indexOf(pkg)] ?? AssessmentReview
                        return <PkgSpot className="h-full w-full" />
                      })()}
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{pkg.type}</span>
                  </div>
                  <CardTitle>{pkg.name}</CardTitle>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{pkg.headline}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                    <a href={`#${pkg.id}`} className="text-sm font-semibold text-brand hover:underline">
                      View scope
                    </a>
                    <Link to={packageCta(pkg.id)} className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-brand hover:underline">
                      {pkg.ctaLabel} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Package Sections */}
      <section className="section">
        <div className="container space-y-10">
          <SectionHead eyebrow="Detailed Scope" title="What is included" accent="and excluded">
            Every engagement is confirmed in writing before work starts. Hardware, third-party licenses and cloud subscriptions are billed separately.
          </SectionHead>
          {consultancyPackages.map((pkg) => (
            <Card key={pkg.id} id={pkg.id} className="scroll-mt-24">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-sm font-semibold uppercase tracking-wider text-brand">{pkg.type}</span>
                    <h3 className="mt-1 text-2xl font-bold text-navy">{pkg.name} — scope &amp; deliverables</h3>
                    <p className="mt-1 text-slate-600">Estimated timeline: {pkg.duration}</p>
                  </div>
                  <div className="shrink-0">
                    <Button asChild>
                      <Link to={packageCta(pkg.id)}>
                        {pkg.ctaLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                  <div>
                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-navy"><span className="sr-only">{pkg.name}: </span>What’s included</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                      {pkg.included.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-navy"><span className="sr-only">{pkg.name}: </span>Customer deliverables</h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-navy"><span className="sr-only">{pkg.name}: </span>Not included</h4>
                      <ul className="space-y-2 text-sm text-slate-600">
                        {pkg.excluded.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                      <p><strong className="text-navy">Pricing:</strong> {pkg.pricingBasis}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Package Comparison Table */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Comparison" title="Compare all three" accent="packages" />
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Feature</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Assessment</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Startup Pack</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Managed IT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {packageComparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="px-5 py-3.5 font-semibold text-navy">{row.feature}</th>
                    <td className="px-5 py-3.5">{row.assessment}</td>
                    <td className="px-5 py-3.5">{row.startup}</td>
                    <td className="px-5 py-3.5">{row.managed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Engagement Lifecycle" title="How we" accent="work" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packageProcess.map((step, i) => {
              const StepSpot = PROCESS_SPOTS[i]
              return (
                <Card key={step.title}>
                  <CardContent>
                    {StepSpot && (
                      <div className="mb-3 h-14 w-14" aria-hidden="true">
                        <StepSpot className="h-full w-full" />
                      </div>
                    )}
                    <CardTitle className="text-base">{step.title}</CardTitle>
                    <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Package" accent="questions" />
          <FaqList items={packageFaq} />
          <p className="mt-8 text-center text-sm text-slate-600">
            Related:{' '}
            <Link to="/services" className="font-semibold text-brand hover:underline">All Services</Link>
            {' · '}
            <Link to="/it-cost-estimator" className="font-semibold text-brand hover:underline">IT Cost Estimator</Link>
            {' · '}
            <Link to="/security-practices" className="font-semibold text-brand hover:underline">Security Practices</Link>
          </p>
        </div>
      </section>

      <CtaBanner text="Need help choosing between an Assessment, Startup Pack or Managed IT Retainer?" />
    </Layout>
  )
}
