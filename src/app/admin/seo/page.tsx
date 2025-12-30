'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Globe, Search, Share2, Twitter, Save, CheckCircle2, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function SEOSettingsPage() {
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    // Basic SEO
    pageTitle: 'AI Literacy - Master AI for Business | Professional Training',
    metaDescription: 'The AI Literacy course trusted by Fortune 500 consultants. Learn to leverage AI strategically, communicate with technical teams, and lead AI initiatives with confidence.',
    keywords: 'AI training, artificial intelligence course, business AI, prompt engineering, AI literacy, enterprise AI training',
    
    // Open Graph
    ogTitle: 'AI Literacy - Master AI for Business',
    ogDescription: 'The AI Literacy course trusted by Fortune 500 consultants. Learn to leverage AI strategically and lead AI initiatives with confidence.',
    ogImage: '/og-image.jpg',
    
    // Twitter
    twitterTitle: 'AI Literacy - Master AI for Business',
    twitterDescription: 'The AI Literacy course trusted by Fortune 500 consultants. Learn to leverage AI strategically.',
    twitterImage: '/twitter-image.jpg',
    twitterHandle: '@ailiteracy',
    
    // Structured Data
    courseName: 'AI Literacy for Business Professionals',
    courseProvider: 'AI Literacy',
    courseDescription: 'Comprehensive AI training for business professionals covering AI fundamentals, prompt engineering, business strategy, and ethics.',
    coursePrice: '0',
    courseCurrency: 'USD',
  });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('SEO settings saved successfully');
    }, 1000);
  };

  const updateSetting = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">SEO Settings</h1>
            <p className="text-muted-foreground text-sm">Manage search engine optimization and social sharing</p>
          </div>
          <Button onClick={handleSave} disabled={saving} className="gap-2">
            {saving ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                  <Save className="h-4 w-4" />
                </motion.div>
                Saving...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>

        <Tabs defaultValue="basic" className="space-y-6">
          <TabsList>
            <TabsTrigger value="basic" className="gap-2">
              <Search className="h-4 w-4" />
              Basic SEO
            </TabsTrigger>
            <TabsTrigger value="social" className="gap-2">
              <Share2 className="h-4 w-4" />
              Social Sharing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Page Meta Tags
                </CardTitle>
                <CardDescription>
                  These settings control how your page appears in search engine results.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pageTitle">Page Title</Label>
                  <Input
                    id="pageTitle"
                    value={settings.pageTitle}
                    onChange={(e) => updateSetting('pageTitle', e.target.value)}
                    placeholder="Your page title"
                  />
                  <p className="text-xs text-muted-foreground">
                    {settings.pageTitle.length}/60 characters (recommended)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="metaDescription">Meta Description</Label>
                  <Textarea
                    id="metaDescription"
                    value={settings.metaDescription}
                    onChange={(e) => updateSetting('metaDescription', e.target.value)}
                    placeholder="Describe your page"
                    rows={3}
                  />
                  <p className="text-xs text-muted-foreground">
                    {settings.metaDescription.length}/160 characters (recommended)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="keywords">Keywords</Label>
                  <Input
                    id="keywords"
                    value={settings.keywords}
                    onChange={(e) => updateSetting('keywords', e.target.value)}
                    placeholder="keyword1, keyword2, keyword3"
                  />
                  <p className="text-xs text-muted-foreground">
                    Comma-separated list of relevant keywords
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Structured Data (Schema.org)</CardTitle>
                <CardDescription>
                  Rich snippets help search engines understand your content better.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="courseName">Course Name</Label>
                    <Input
                      id="courseName"
                      value={settings.courseName}
                      onChange={(e) => updateSetting('courseName', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="courseProvider">Provider Name</Label>
                    <Input
                      id="courseProvider"
                      value={settings.courseProvider}
                      onChange={(e) => updateSetting('courseProvider', e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="courseDescription">Course Description</Label>
                  <Textarea
                    id="courseDescription"
                    value={settings.courseDescription}
                    onChange={(e) => updateSetting('courseDescription', e.target.value)}
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Facebook className="h-5 w-5 text-blue-600" />
                  Open Graph (Facebook, LinkedIn)
                </CardTitle>
                <CardDescription>
                  Control how your page appears when shared on Facebook and LinkedIn.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ogTitle">OG Title</Label>
                  <Input
                    id="ogTitle"
                    value={settings.ogTitle}
                    onChange={(e) => updateSetting('ogTitle', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ogDescription">OG Description</Label>
                  <Textarea
                    id="ogDescription"
                    value={settings.ogDescription}
                    onChange={(e) => updateSetting('ogDescription', e.target.value)}
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ogImage">OG Image URL</Label>
                  <Input
                    id="ogImage"
                    value={settings.ogImage}
                    onChange={(e) => updateSetting('ogImage', e.target.value)}
                    placeholder="/og-image.jpg"
                  />
                  <p className="text-xs text-muted-foreground">
                    Recommended size: 1200x630 pixels
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Twitter className="h-5 w-5 text-sky-500" />
                  Twitter Card
                </CardTitle>
                <CardDescription>
                  Control how your page appears when shared on Twitter/X.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="twitterTitle">Twitter Title</Label>
                  <Input
                    id="twitterTitle"
                    value={settings.twitterTitle}
                    onChange={(e) => updateSetting('twitterTitle', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="twitterDescription">Twitter Description</Label>
                  <Textarea
                    id="twitterDescription"
                    value={settings.twitterDescription}
                    onChange={(e) => updateSetting('twitterDescription', e.target.value)}
                    rows={2}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="twitterImage">Twitter Image URL</Label>
                    <Input
                      id="twitterImage"
                      value={settings.twitterImage}
                      onChange={(e) => updateSetting('twitterImage', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitterHandle">Twitter Handle</Label>
                    <Input
                      id="twitterHandle"
                      value={settings.twitterHandle}
                      onChange={(e) => updateSetting('twitterHandle', e.target.value)}
                      placeholder="@yourhandle"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
