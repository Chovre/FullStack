import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import FeatureCard from "../components/common/FeatureCard";

function Home() {
  const { user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  if(user) {
    return <Navigate to="/dashboard" />;
  }

  const features = [
    {
      icon: "🤖",
      title: "AI Resume Analyzer",
      description: "Get personalized feedback on your resume using advanced AI technology"
    },
    {
      icon: "📊",
      title: "Smart Progress Tracking",
      description: "Track your preparation progress and get tailored recommendations"
    },
    {
      icon: "🏢",
      title: "Drive Management",
      description: "Never miss eligible company drives with real-time notifications"
    }
  ];

  const stats = [
    { number: "10K+", label: "Students Placed" },
    { number: "500+", label: "Partner Companies" },
    { number: "95%", label: "Success Rate" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#D3DAD9] via-white to-[#F0F4F8]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        <div className="relative max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Animated Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 border border-[#715A5A]/20 shadow mb-6">
              <span className="w-1.5 h-1.5 bg-[#715A5A] rounded-full mr-2 animate-pulse"></span>
              <span className="text-[#715A5A] font-medium text-xs">Trusted by 50,000+ Students</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              <span className="text-[#37353E]">Your Path to</span>
              <br />
              <span className="gradient-text">Dream Career</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-[#44444E] mb-6 max-w-2xl mx-auto">
              Intelligent placement preparation platform with AI-powered tools and personalized guidance
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
              <Link 
                to="/login" 
                className="btn-primary px-6 py-2.5 text-sm"
              >
                🚀 Start Your Journey
              </Link>
              <Link 
                to="/login" 
                className="btn-secondary px-6 py-2.5 text-sm"
              >
                📚 Explore Features
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl mx-auto">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center p-3 bg-white/50 rounded-lg border border-[#D3DAD9]"
                >
                  <div className="text-lg md:text-xl font-bold text-[#37353E] mb-1">
                    {stat.number}
                  </div>
                  <div className="text-xs text-[#715A5A] font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#37353E] mb-2">
              Everything You Need to Succeed
            </h2>
            <p className="text-base text-[#44444E] max-w-xl mx-auto">
              Comprehensive tools designed to streamline your placement journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;