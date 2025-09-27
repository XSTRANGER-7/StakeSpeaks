'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Mic, Users, DollarSign, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-purple-950">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          SpeakStake
        </div>
        <div className="space-x-4">
          <Link href="/auth">
            <Button variant="outline" className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white">
              Sign In
            </Button>
          </Link>
          <Link href="/auth">
            <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 py-20 text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight">
          The Future of<br />Speaking is Here
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Stake to speak, engage with thought leaders, and earn rewards in the world's first 
          decentralized speaking platform powered by blockchain technology.
        </p>
        <Link href="/auth">
          <Button size="lg" className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-lg px-8 py-4">
            Start Speaking <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </motion.section>

      {/* Features */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Revolutionary Features
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience the next generation of speaking engagements with blockchain-powered innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Mic className="h-8 w-8" />,
              title: "Stake to Speak",
              description: "Speakers stake USDC to host sessions, ensuring quality content and commitment"
            },
            {
              icon: <Users className="h-8 w-8" />,
              title: "Live Engagement",
              description: "Real-time audio streaming and interactive chat with Super Chat tipping"
            },
            {
              icon: <DollarSign className="h-8 w-8" />,
              title: "Earn Rewards",
              description: "Attendees earn rewards, speakers get 70% of stakes, treasury funds platform growth"
            },
            {
              icon: <Shield className="h-8 w-8" />,
              title: "Fully Decentralized",
              description: "Built on Polygon with Filecoin storage, no central authority controls your data"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors h-full">
                <CardContent className="p-6 text-center">
                  <div className="text-purple-400 mb-4 flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-6 py-20 bg-gray-900/30 rounded-3xl my-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            How It Works
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Connect & Fund",
              description: "Connect your wallet and buy USDC easily with MoonPay integration"
            },
            {
              step: "02", 
              title: "Stake & Engage",
              description: "Stake USDC to join sessions or create your own speaking opportunity"
            },
            {
              step: "03",
              title: "Earn & Learn", 
              description: "Participate, send Super Chats, and earn rewards while learning from experts"
            }
          ].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-6xl font-bold text-purple-400/30 mb-4">
                {step.step}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white">
                {step.title}
              </h3>
              <p className="text-gray-400">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 py-20 text-center"
      >
        <h2 className="text-4xl font-bold mb-6 text-white">
          Ready to Transform Your Speaking Experience?
        </h2>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Join thousands of speakers and learners in the decentralized future of knowledge sharing
        </p>
        <Link href="/auth">
          <Button size="lg" className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-lg px-8 py-4">
            Launch Your Journey <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </motion.section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-gray-800 text-center text-gray-500">
        <div className="mb-4 text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          SpeakStake
        </div>
        <p>© 2024 SpeakStake. Building the decentralized future of speaking.</p>
      </footer>
    </div>
  );
}