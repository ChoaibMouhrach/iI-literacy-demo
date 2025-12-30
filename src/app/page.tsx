'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Section, SectionTitle } from '@/components/section';
import { getPlatformStats, getApprovedLandingReviews, mockCompanies, mockModules } from '@/lib/mock-data';
import { 
  Menu,
  Play,
  Check,
  X,
  Brain,
  Sparkles,
  Target,
  Shield,
  Star,
  ArrowRight,
  Clock,
  Award,
  Users,
  BookOpen,
  Quote,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const navigationLinks = [
  { title: 'Course', href: '#course' },
  { title: 'Curriculum', href: '#curriculum' },
  { title: 'Reviews', href: '#reviews' },
  { title: 'FAQ', href: '#faq' },
];

const courseHighlights = [
  'Master AI fundamentals without coding',
  'Learn prompt engineering that gets results',
  'Build business cases for AI initiatives',
  'Navigate AI ethics and governance',
  'Certificate upon completion',
];

const traditionalProblems = [
  'Generic content not tailored for business',
  'Too technical or too superficial',
  'No practical frameworks to apply',
  'Outdated information',
];

const moduleIcons = [Brain, Sparkles, Target, Shield];

const faqs = [
  {
    question: 'Who is this course for?',
    answer: 'AI Literacy is designed for business professionals, consultants, managers, and executives who want to understand AI without needing a technical background. If you make decisions about AI adoption, work with AI teams, or want to leverage AI in your role, this course is for you.',
  },
  {
    question: 'Do I need coding experience?',
    answer: 'No coding required. This course focuses on AI concepts, practical applications, and strategic thinking. You\'ll learn to use AI tools effectively and make informed decisions about AI initiatives without writing a single line of code.',
  },
  {
    question: 'How long does the course take?',
    answer: 'The full course is approximately 4 hours of video content across 12 lessons. Most professionals complete it in 2-3 weeks, learning at their own pace. You can resume exactly where you left off.',
  },
  {
    question: 'Is there a certificate?',
    answer: 'Yes! Upon completing all modules and assessments, you\'ll receive a verified AI Literacy certificate that you can share on LinkedIn and include in your professional credentials.',
  },
  {
    question: 'Can my whole team take this course?',
    answer: 'Absolutely. We offer enterprise licensing with team management, progress tracking, and detailed analytics. Contact us for volume pricing and custom onboarding.',
  },
  {
    question: 'How current is the content?',
    answer: 'We update the course quarterly to reflect the rapidly evolving AI landscape. You\'ll always have access to the latest content, including new tools, techniques, and best practices.',
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const stats = getPlatformStats();
  const landingReviews = getApprovedLandingReviews();
  const activeCompanies = mockCompanies.filter(c => c.status === 'active');

  return (
    <div className="container border-x mx-auto flex-1 min-h-screen bg-background max-w-full sm:max-w-screen-sm md:max-w-3xl lg:max-w-5xl xl:max-w-7xl">
      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-4 px-4">
        <div className="border min-w-[280px] sm:min-w-md lg:min-w-2xl xl:min-w-4xl rounded-lg backdrop-blur bg-background/80 flex items-center p-4">
          <div className="flex items-center gap-3">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] px-4">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Logo size={24} />
                    <span>AI Literacy</span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 mt-4">
                  {navigationLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="px-3 py-2 text-sm hover:bg-muted rounded-md transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-4">
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full">Sign In</Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
            <div className="flex items-center gap-2">
              <Logo size={28} />
              <span className="font-semibold hidden sm:inline">AI Literacy</span>
            </div>
          </div>

          <ul className="px-4 flex-1 items-center text-muted-foreground gap-4 hidden md:flex text-sm">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-foreground transition-colors">
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex-1 md:hidden" />
          <Link href="/login">
            <Button>Sign In</Button>
          </Link>
        </div>
      </div>

      <main>
        {/* Hero Section */}
        <Section className="border-b pb-12 pt-32 sm:py-24 sm:pt-32 md:pb-32 md:pt-40 lg:pb-48 lg:pt-54 flex items-center justify-center px-4">
          <div className="text-center max-w-3xl flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-sm text-primary bg-primary/10 px-4 py-1.5 rounded-full mx-auto mb-6"
            >
              <Sparkles size={14} />
              <span>Trusted by 200+ professionals at top consulting firms</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight"
            >
              Master AI for Business
              <span className="text-primary block mt-2">Without the Tech Jargon</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground mt-6 text-base sm:text-lg max-w-2xl mx-auto"
            >
              The AI Literacy course that Fortune 500 consultants trust. Learn to leverage AI strategically, 
              communicate with technical teams, and lead AI initiatives with confidence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-center"
            >
              <Link href="/login">
                <Button size="lg" className="w-full sm:w-auto gap-2 text-base px-8">
                  <Play size={18} />
                  Start Learning Free
                </Button>
              </Link>
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto text-base">
                <a href="#curriculum">
                  View Curriculum
                  <ArrowRight size={16} className="ml-2" />
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>4 hours of content</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen size={16} />
                <span>12 lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={16} />
                <span>Certificate included</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-6 flex items-center justify-center gap-1"
            >
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="ml-2 text-sm font-medium">{stats.averageRating}</span>
              <span className="text-sm text-muted-foreground">from 200+ reviews</span>
            </motion.div>
          </div>
        </Section>

        {/* Social Proof Stats */}
        <Section className="py-12 px-4 bg-muted/30">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '220+', label: 'Professionals Trained' },
              { value: `${stats.totalCompanies}`, label: 'Enterprise Clients' },
              { value: `${stats.averageRating}`, label: 'Average Rating', icon: Star },
              { value: '94%', label: 'Completion Rate' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-foreground flex items-center justify-center gap-1">
                  {stat.value}
                  {stat.icon && <stat.icon size={24} className="fill-yellow-400 text-yellow-400" />}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Trusted By Section */}
        <Section className="py-12 px-4">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by teams at leading consulting and professional services firms
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {activeCompanies.slice(0, 7).map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="text-xl font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors"
              >
                {company.name}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Why This Course Section */}
        <div id="course" className="scroll-mt-20">
          <Section>
            <SectionTitle
              title="Why AI Literacy?"
              description="The AI knowledge gap is costing businesses millions. Bridge it."
            />
            <div className="grid grid-cols-1 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 sm:p-8 md:p-12"
              >
                <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
                  <Check size={20} />
                  What You&apos;ll Learn
                </h3>
                <div className="mt-4 flex flex-col gap-3 text-sm sm:text-base">
                  {courseHighlights.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span>{point}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-6 sm:p-8 md:p-12 md:border-l bg-muted/20"
              >
                <h3 className="text-lg font-semibold flex items-center gap-2 text-muted-foreground">
                  <X size={20} />
                  Other AI Courses
                </h3>
                <div className="mt-4 flex flex-col gap-3 text-muted-foreground text-sm sm:text-base">
                  {traditionalProblems.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                        <X size={12} />
                      </div>
                      <span>{point}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </Section>
        </div>

        {/* Curriculum Section */}
        <div id="curriculum" className="scroll-mt-20">
          <Section>
            <SectionTitle
              title="Course Curriculum"
              description="4 comprehensive modules designed for business professionals."
            />
            <div className="grid grid-cols-1 md:grid-cols-2">
              {mockModules.map((module, index) => {
                const IconComponent = moduleIcons[index];
                return (
                  <motion.div
                    key={module.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-6 sm:p-8 md:p-10 hover:bg-muted/40 transition-colors group ${
                      index % 2 !== 0 ? 'md:border-l' : ''
                    } ${index < 2 ? 'border-b' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                        <IconComponent size={24} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-muted-foreground mb-1">Module {index + 1}</div>
                        <h3 className="text-lg font-semibold mb-2">{module.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {module.description}
                        </p>
                        <div className="mt-3 text-xs text-muted-foreground">
                          3 lessons • ~1 hour
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Section>
        </div>

        {/* Reviews Section */}
        <div id="reviews" className="scroll-mt-20">
          <Section>
            <SectionTitle
              title="What Professionals Say"
              description="Real feedback from consultants, managers, and executives."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {landingReviews.slice(0, 6).map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 sm:p-8 hover:bg-muted/40 transition-colors border-t first:border-t md:[&:nth-child(2)]:border-t lg:[&:nth-child(3)]:border-t md:border-l md:first:border-l-0 lg:[&:nth-child(3n+1)]:border-l-0"
                >
                  <Quote size={24} className="text-primary/20 mb-3" />
                  <p className="text-sm leading-relaxed mb-4">{review.comment}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{review.studentName}</p>
                      <div className="flex mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={12}
                            className={
                              star <= review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground/20'
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>

        {/* FAQ Section */}
        <div id="faq" className="scroll-mt-20">
          <Section>
            <SectionTitle
              title="Frequently Asked Questions"
              description="Everything you need to know about AI Literacy."
            />
            <div className="max-w-2xl mx-auto p-6 sm:p-8">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left text-sm sm:text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Section>
        </div>

        {/* CTA Section */}
        <Section className="py-16 sm:py-20 px-4 bg-primary text-primary-foreground">
          <div className="text-center max-w-2xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4"
            >
              Ready to Become AI Literate?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="opacity-90 mb-8 text-base sm:text-lg"
            >
              Join 220+ professionals who&apos;ve transformed their understanding of AI. 
              Start learning today and lead with confidence.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Link href="/login">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2 text-base px-8">
                  Start Learning Free
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto text-base">
                  <Users size={16} className="mr-2" />
                  Enterprise Pricing
                </Button>
              </Link>
            </motion.div>
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer className="p-6 sm:p-8 md:p-10 lg:p-12 border-t">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <div>
              <p className="font-semibold">AI Literacy</p>
              <p className="text-xs text-muted-foreground">Master AI for Business</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <a href="#course" className="hover:text-foreground transition-colors">Course</a>
            <a href="#curriculum" className="hover:text-foreground transition-colors">Curriculum</a>
            <a href="#reviews" className="hover:text-foreground transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t text-xs text-muted-foreground">
          © 2024 AI Literacy. All rights reserved. Demo version for demonstration purposes.
        </div>
      </footer>
    </div>
  );
}
