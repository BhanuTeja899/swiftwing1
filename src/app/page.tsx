import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Compass, Wind } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-svh">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    SwiftWing Delivery
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Experience the future of logistics with our AI-powered drone
                    delivery system. Fast, efficient, and intelligent.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/order">
                      Create a Delivery
                      <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <Link href="/fleet">View the Fleet</Link>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Bot className="h-48 w-48 text-primary animate-bounce" style={{ animationDuration: '2s' }} />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Why Choose SwiftWing?
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform leverages cutting-edge AI to provide unparalleled
                  delivery services.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="grid gap-1 text-center">
                <Compass className="h-10 w-10 mx-auto text-primary" />
                <h3 className="text-xl font-bold">AI-Optimized Routes</h3>
                <p className="text-muted-foreground">
                  Our system analyzes weather, traffic, and airspace to find the
                  fastest and safest path for your delivery.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <Wind className="h-10 w-10 mx-auto text-primary" />
                <h3 className="text-xl font-bold">Dynamic Fleet Management</h3>
                <p className="text-muted-foreground">
                  Real-time monitoring and AI-powered exception handling ensure
                  your package is always on the best route.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <Bot className="h-10 w-10 mx-auto text-primary" />
                <h3 className="text-xl font-bold">Intelligent Automation</h3>
                <p className="text-muted-foreground">
                  From order to delivery, our automated system handles every
                  step, ensuring speed and reliability.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} SwiftWing Delivery. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground">
            MVP
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground">
            GitHub
          </Link>
        </nav>
      </footer>
    </div>
  );
}
