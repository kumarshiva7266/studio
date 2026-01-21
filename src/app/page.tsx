import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BotMessageSquare,
  FileDown,
  FileText,
  Palette,
  ScanSearch,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: 'Multiple Templates',
    description:
      'Choose from a variety of professionally designed, ATS-friendly templates.',
  },
  {
    icon: <BotMessageSquare className="w-8 h-8 text-primary" />,
    title: 'AI Content Optimization',
    description:
      'Get AI-powered suggestions to improve your resume content for clarity and impact.',
  },
  {
    icon: <ScanSearch className="w-8 h-8 text-primary" />,
    title: 'ATS Scan Simulation',
    description:
      'Simulate an ATS scan to identify and fix potential parsing issues.',
  },
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    title: 'Easy Customization',
    description:
      'Customize fonts, colors, and layouts to create a resume that reflects your personal brand.',
  },
  {
    icon: <FileDown className="w-8 h-8 text-primary" />,
    title: 'Multiple Export Options',
    description: 'Download your resume as a PDF, DOCX, or TXT file.',
  },
];

const testimonials = [
  {
    name: 'Sarah L.',
    title: 'Marketing Manager',
    quote:
      'ResumeCraft AI made building my resume so easy. The AI suggestions were incredibly helpful, and I landed more interviews than ever before!',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  },
  {
    name: 'Michael B.',
    title: 'Software Engineer',
    quote:
      "The ATS scanner is a game-changer. I finally understood why my resume wasn't getting past the initial screening. Highly recommend this tool.",
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
  },
  {
    name: 'Jessica P.',
    title: 'Recent Graduate',
    quote:
      "As a recent grad, I had no idea where to start. The templates and AI guidance helped me create a professional resume that got me noticed.",
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
  },
];

export default function Home() {
  const classicTemplateImage = PlaceHolderImages.find(p => p.id === 'template-classic');
  const modernTemplateImage = PlaceHolderImages.find(p => p.id === 'template-modern');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter font-headline sm:text-5xl xl:text-6xl/none">
                    Craft Your Future with AI-Powered Resumes
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Our intelligent platform helps you build a professional,
                    ATS-friendly resume in minutes. Get noticed, get hired.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/builder">
                      Create My Resume Now <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src={classicTemplateImage?.imageUrl || "https://picsum.photos/seed/1/600/800"}
                data-ai-hint={classicTemplateImage?.imageHint || 'resume professional'}
                width={600}
                height={800}
                alt="Hero Resume"
                className="mx-auto overflow-hidden rounded-xl object-cover sm:w-full lg:order-last shadow-2xl"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">
                  Everything You Need to Succeed
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our comprehensive suite of tools empowers you to create the
                  perfect resume for any job application.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 mt-12">
              {features.map((feature) => (
                <div key={feature.title} className="grid gap-2 p-4 rounded-lg hover:bg-card transition-all">
                  {feature.icon}
                  <h3 className="text-lg font-bold font-headline">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="templates"
          className="w-full py-12 md:py-24 lg:py-32 bg-card"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl">
                  Find Your Perfect Style
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Browse our collection of beautiful and effective resume templates.
                </p>
              </div>
            </div>
            <div className="grid gap-8 mt-12 md:grid-cols-2 lg:gap-12">
              <div className="flex flex-col items-center">
                <Image
                  src={classicTemplateImage?.imageUrl || "https://picsum.photos/seed/1/600/800"}
                  data-ai-hint={classicTemplateImage?.imageHint || 'resume professional'}
                  width={500}
                  height={707}
                  alt="Classic Template"
                  className="rounded-lg shadow-lg"
                />
                <h3 className="mt-4 text-xl font-bold font-headline">Classic</h3>
              </div>
              <div className="flex flex-col items-center">
                <Image
                  src={modernTemplateImage?.imageUrl || "https://picsum.photos/seed/2/600/800"}
                  data-ai-hint={modernTemplateImage?.imageHint || 'resume modern'}
                  width={500}
                  height={707}
                  alt="Modern Template"
                  className="rounded-lg shadow-lg"
                />
                <h3 className="mt-4 text-xl font-bold font-headline">Modern</h3>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter font-headline md:text-4xl/tight">
                What Our Users Say
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Thousands of job seekers trust ResumeCraft AI to land their dream jobs.
              </p>
            </div>
            <div className="grid w-full grid-cols-1 gap-6 pt-8 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={testimonial.avatar} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle>{testimonial.name}</CardTitle>
                        <CardDescription>{testimonial.title}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">"{testimonial.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter font-headline md:text-4xl/tight">
                Ready to Land Your Dream Job?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Start building your professional resume today and take the next
                step in your career.
              </p>
            </div>
            <div className="mt-6">
              <Button asChild size="lg">
                <Link href="/builder">
                  Get Started for Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
