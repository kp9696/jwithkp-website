import { Link } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { NotFoundHero } from '@/components/illustrations/HeroLibrary'

export default function NotFound() {
  return (
    <Layout>
      <section className="section">
        <div className="container max-w-xl text-center">
          <NotFoundHero className="mx-auto mb-8 w-full max-w-md" />
          <p className="eyebrow">Error 404</p>
          <h1 className="h1-fluid">Page not found</h1>
          <p className="lead mt-4">We can’t find that page. It may have moved. Start from one of these pages instead.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild><Link to="/">Home</Link></Button>
            <Button asChild variant="secondary"><Link to="/services">Services</Link></Button>
            <Button asChild variant="secondary"><Link to="/contact">Contact</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
