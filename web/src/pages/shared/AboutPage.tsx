import { PageTransition } from '@/components/shared/PageTransition';
import { Card } from '@/components/ui/card';
import { Building2, Users, Award, Shield, Heart, Zap } from 'lucide-react';

const stats = [
  { label: 'Happy Customers', value: '10,000+' },
  { label: 'Services Completed', value: '25,000+' },
  { label: 'Verified Professionals', value: '500+' },
  { label: 'Cities Covered', value: '50+' },
];

const values = [
  { icon: Shield, title: 'Trust & Safety', description: 'Every professional on our platform is thoroughly verified and background-checked.' },
  { icon: Award, title: 'Quality Guaranteed', description: 'We stand behind every service. Not satisfied? We will make it right.' },
  { icon: Heart, title: 'Customer First', description: 'Your satisfaction is our top priority. Our support team is available 24/7.' },
  { icon: Zap, title: 'Fast & Reliable', description: 'Book a service in minutes and get same-day service in most areas.' },
  { icon: Users, title: 'Expert Professionals', description: 'Skilled, trained, and experienced professionals ready to serve you.' },
  { icon: Building2, title: 'Nationwide Reach', description: 'Expanding across the country to bring quality home services to everyone.' },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-50 dark:bg-primary-500/10">
            <Building2 className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">About HomeServ</h1>
          <p className="text-secondary-400 mt-2">Your trusted platform for premium home services</p>
        </div>

        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Our Story</h2>
          <div className="space-y-4 text-secondary-600 dark:text-secondary-400 leading-relaxed">
            <p>
              HomeServ was founded with a simple mission: to make quality home services accessible, reliable, and convenient for everyone. We recognized the frustration of finding trustworthy professionals for home maintenance and repair tasks.
            </p>
            <p>
              What started as a small local initiative has grown into a comprehensive platform serving thousands of customers across the country. We have built a network of verified professionals who share our commitment to excellence.
            </p>
            <p>
              Today, HomeServ offers a wide range of services from AC repair and plumbing to electrical work, cleaning, painting, and more. Our technology-driven approach ensures seamless booking, secure payments, and real-time tracking.
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-4 text-center">
              <p className="text-2xl font-bold text-primary-600">{stat.value}</p>
              <p className="text-sm text-secondary-400 mt-1">{stat.label}</p>
            </Card>
          ))}
        </div>

        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6 text-center">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-500/10">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white mb-1">{value.title}</h3>
                  <p className="text-sm text-secondary-400">{value.description}</p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Our Mission</h2>
          <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
            To revolutionize the home services industry by providing a seamless, transparent, and trustworthy platform that connects homeowners with the best professionals. We are committed to continuously improving our services, expanding our reach, and maintaining the highest standards of quality and customer satisfaction.
          </p>
        </Card>
      </div>
    </PageTransition>
  );
}
