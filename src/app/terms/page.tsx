'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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

      <main className="container mx-auto px-4 py-16 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 2024</p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using AI Literacy (&quot;the Service&quot;), you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use the Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
              <p className="text-muted-foreground">
                AI Literacy provides online educational content focused on artificial intelligence literacy for business professionals. 
                The Service includes video lessons, downloadable resources, assessments, and certificates of completion.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">3. User Accounts</h2>
              <p className="text-muted-foreground">
                To access the Service, you must create an account. You are responsible for maintaining the confidentiality 
                of your account credentials and for all activities that occur under your account. You agree to notify us 
                immediately of any unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">4. Payment and Refunds</h2>
              <p className="text-muted-foreground">
                Payment is required for access to course content. We offer a 30-day money-back guarantee for individual 
                purchases. Enterprise and team plans are subject to separate agreement terms. All prices are in USD unless 
                otherwise specified.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">5. Intellectual Property</h2>
              <p className="text-muted-foreground">
                All content provided through the Service, including videos, documents, and assessments, is owned by AI Literacy 
                and protected by copyright laws. You may not reproduce, distribute, or create derivative works without explicit 
                written permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">6. Acceptable Use</h2>
              <p className="text-muted-foreground">You agree not to:</p>
              <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                <li>Share your account credentials with others</li>
                <li>Download or redistribute course content</li>
                <li>Use the Service for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access to the Service</li>
                <li>Interfere with the proper functioning of the Service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">7. Certificates</h2>
              <p className="text-muted-foreground">
                Certificates of completion are issued upon successful completion of all course modules. Certificates are 
                for personal and professional use and represent completion of the course content at the time of issuance.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">8. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                The Service is provided &quot;as is&quot; without warranties of any kind. We are not liable for any indirect, 
                incidental, or consequential damages arising from your use of the Service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">9. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. Continued use of the Service after changes 
                constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">10. Contact</h2>
              <p className="text-muted-foreground">
                For questions about these Terms of Service, please contact us at{' '}
                <a href="mailto:legal@ailiteracy.demo" className="text-primary hover:underline">legal@ailiteracy.demo</a>.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t">
            <p className="text-sm text-muted-foreground text-center">
              This is a demo application. These terms are for demonstration purposes only.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
