import OrderClientPage from '@/app/_components/order-client-page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function OrderPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          AI-Powered Drone Delivery
        </h1>
        <p className="text-lg text-muted-foreground">
          Enter delivery details to get the fastest, most efficient route optimized by AI.
        </p>
      </div>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Create a New Delivery</CardTitle>
        </CardHeader>
        <CardContent>
          <OrderClientPage />
        </CardContent>
      </Card>
    </div>
  );
}
