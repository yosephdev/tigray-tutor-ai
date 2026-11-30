
'use client';
import React from 'react';
import Link from '@/components/LocaleLink';
import { BookOpen, Brain, Globe, Users, Zap, Shield, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/AuthProvider';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useTranslations } from 'next-intl';

export function LandingPage() {
  const { user } = useAuth();
  const t = useTranslations('landingPage');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gray-800 dark:text-white">
              {t('title')}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            {user ? (
              <Link href="/dashboard">
                <Button>{t('continueLearning')}</Button>
              </Link>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="outline">{t('signIn')}</Button>
                </Link>
                <Link href="/auth/signup">
                  <Button>{t('getStarted')}</Button>
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
          {t('subtitle')}
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-700 dark:text-gray-200 mb-8">
          {t('title')}
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
          {t('description')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {user ? (
            <Link href="/dashboard">
              <Button size="lg" className="text-lg px-8 py-4">
                {t('continueLearning')}
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/auth/signup">
                <Button size="lg" className="text-lg px-8 py-4">
                  {t('startLearningFree')}
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                  {t('signIn')}
                </Button>
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-16">
          {t('whyChoose')}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="card-hover">
            <CardHeader>
              <Globe className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t('features.tigrinyaFirst.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {t('features.tigrinyaFirst.description')}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <Brain className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t('features.aiPowered.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {t('features.aiPowered.description')}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <BookOpen className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t('features.ethiopianCurriculum.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {t('features.ethiopianCurriculum.description')}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <Zap className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t('features.offlineFirst.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {t('features.offlineFirst.description')}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <Users className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t('features.interactiveLearning.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {t('features.interactiveLearning.description')}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <Shield className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t('features.securePrivate.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {t('features.securePrivate.description')}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <Trophy className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t('features.gamification.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {t('features.gamification.description')}
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="bg-primary/10 rounded-2xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('cta.description')}
          </p>
          {!user && (
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8 py-4">
                {t('cta.getStarted')}
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="h-6 w-6" />
                <span className="text-xl font-bold">{t('title')}</span>
              </div>
              <p className="text-gray-300">
                {t('footer.description')}
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t('footer.features')}</h3>
              <ul className="space-y-2 text-gray-300">
                <li>{t('footer.aiTutoring')}</li>
                <li>{t('footer.tigrinyaTranslation')}</li>
                <li>{t('footer.voiceInteraction')}</li>
                <li>{t('footer.pdfProcessing')}</li>
                <li>{t('footer.offlineLearning')}</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t('footer.support')}</h3>
              <ul className="space-y-2 text-gray-300">
                <li>{t('footer.helpCenter')}</li>
                <li>{t('footer.documentation')}</li>
                <li>{t('footer.community')}</li>
                <li>{t('footer.contactUs')}</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t('footer.connect')}</h3>
              <ul className="space-y-2 text-gray-300">
                <li>{t('footer.github')}</li>
                <li>{t('footer.twitter')}</li>
                <li>{t('footer.linkedin')}</li>
                <li>{t('footer.email')}</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>{t('footer.copyright')}</p>
            <p className="mt-2">{t('footer.contact')}<a href="mailto:contact@yoseph.dev" className="text-primary hover:underline">contact@yoseph.dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
