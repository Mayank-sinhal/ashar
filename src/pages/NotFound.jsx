import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { Container, Button } from '@/components/ui'
import PageWrapper from '@/components/layout/PageWrapper'

export default function NotFound() {
  return (
    <PageWrapper>
      <Container>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="animate-slide-up">
            {/* 404 Display */}
            <h1 className="text-8xl sm:text-9xl font-extrabold text-gradient select-none">
              404
            </h1>

            <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-surface-900 dark:text-white">
              Page Not Found
            </h2>

            <p className="mt-3 text-lg text-surface-500 dark:text-surface-400 max-w-md mx-auto">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                as={Link}
                to="/"
                leftIcon={<Home className="h-4 w-4" />}
              >
                Go Home
              </Button>
              <Button
                variant="ghost"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => window.history.back()}
              >
                Go Back
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </PageWrapper>
  )
}
