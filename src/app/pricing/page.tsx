'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Logo } from '@/components/logo';
import { Check, ArrowLeft, Users, Building2, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Individual',
    description: 'Perfect for professionals looking to upskill',
    price: '$199',
    period: 'one-time',
    features: [
      'Full course access (4 modules, 12 lessons)',
      'Downloadable resources & templates',
      'Certificate of completion',
      'Lifetime access to content',
      '30-day money-back guarantee',
    ],
    cta: 'Get Started',
    href: '/login',
    popular: false,
    icon: Sparkles,
  },
  {
    name: 'Team',
    description: 'For small teams building AI capabilities',
    price: '$149',
    period: 'per seat',
    features: [
      'Everything in Individual',
      'Team progress dashboard',
      'Bulk enrollment (5-25 seats)',
      'Priority email support',
      'Team completion reports',
      'Shared resource library',
    ],
    cta: 'Contact Sales',
    href: 'mailto:sales@ailiteracy.demo',
    popular: true,
    icon: Users,
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large organizations',
    price: 'Custom',
    period: 'contact us',
    features: [
      'Everything in Team',
      'Unlimited seats',
      'Custom branding & white-label',
      'SSO & advanced security',
      'Dedicated account manager',
      'Custom content & workshops',
      'API access & integrations',
    ],
    cta: 'Contact Sales',
    href: 'mailto:enterprise@ailiteracy.demo',
    popular: false,
    icon: Building2,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo size={28} />
            <span className="font-semibold">AI Literacy</span>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-muted-foreground text-lg">
            Invest in your team&apos;s AI literacy. Choose the plan that fits your needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`h-full flex flex-col ${plan.popular ? 'border-primary shadow-lg relative' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
                )}
                <CardHeader>
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <plan.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">{plan.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? 'default' : 'outline'}
                    asChild
                  >
                    <Link href={plan.href}>{plan.cta}</Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-sm text-muted-foreground"
        >
          <p>All plans include a 30-day money-back guarantee. No questions asked.</p>
          <p className="mt-2">
            Questions? <a href="mailto:hello@ailiteracy.demo" className="text-primary hover:underline">Contact us</a>
          </p>
        </motion.div>
      </main>
    </div>
  );
}
