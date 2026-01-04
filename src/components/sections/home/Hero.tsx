'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, CheckCircle, Zap, Shield } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'New Release',
  title: 'Technology Made Simple',
  subtitle:
    "Clean, intuitive solutions that remove complexity and put powerful tools in everyone's hands. Experience the future of user-friendly innovation.",
  primaryCta: 'Get Started',
  primaryCtaHref: '/start',
  secondaryCta: 'Watch Demo',
  imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop&q=80',
  imageAlt: 'Clean technology interface showcasing intuitive design',
  features: [
    { title: 'Intuitive Design', description: 'Built for everyone to understand' },
    { title: 'Smart Automation', description: 'Efficiency without the complexity' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePrimaryCta = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="hero" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
              >
                <span data-editable="badge">{config.badge}</span>
              </Badge>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                  <span data-editable="title">{config.title}</span>
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                  <span data-editable="subtitle">{config.subtitle}</span>
                </p>
              </div>
            </div>

            {/* Feature List */}
            <div className="space-y-3">
              {config.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="text-primary mt-1">
                    {idx === 0 && <CheckCircle className="h-5 w-5" />}
                    {idx === 1 && <Zap className="h-5 w-5" />}
                  </div>
                  <div>
                    <span className="font-medium">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </span>
                    <span className="text-muted-foreground ml-2">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePrimaryCta}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 group"
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-200 group"
              >
                <Play
                  className={`mr-2 h-4 w-4 transition-transform ${isPlaying ? 'scale-110' : 'group-hover:scale-110'}`}
                />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-muted/50 backdrop-blur-sm border border-border/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                width={800}
                height={600}
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                priority
              />

              {/* Floating Elements */}
              <div className="absolute top-6 right-6 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border/50 shadow-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>

              <div className="absolute bottom-6 left-6 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border/50 shadow-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
