import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Video, Award, ArrowRight, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function WelcomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <BookOpen className="h-6 w-6 text-indigo-600" />,
      title: "Vast Course Library",
      description: "Explore diverse topics from programming to business, taught by experts worldwide."
    },
    {
      icon: <Video className="h-6 w-6 text-indigo-600" />,
      title: "Interactive Learning",
      description: "Engage with high-quality video content, quizzes, and interactive assignments."
    },
    {
      icon: <Award className="h-6 w-6 text-indigo-600" />,
      title: "Earn Certificates",
      description: "Get recognized for your achievements with verifiable certificates of completion."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                <span className="text-white font-bold text-2xl font-serif">K</span>
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-indigo-600">
                KnowledgeFlow
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/login')}
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors px-4 py-2"
              >
                Log in
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-medium shadow-md shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-lg transition-all"
              >
                Sign up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-indigo-100/50 blur-3xl" />
          <div className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-100/50 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              Master the skills that <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">shape the future</span>
            </h1>
            <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
              Join thousands of learners elevating their careers through flexible, deeply engaging, and professionally crafted courses.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button onClick={() => navigate('/signup')} className="flex items-center space-x-2 bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/20 transition-all w-full sm:w-auto justify-center">
                <span>Start Learning Now</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={() => navigate('/login')} className="flex items-center space-x-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all w-full sm:w-auto justify-center shadow-sm">
                <PlayCircle className="h-5 w-5 text-indigo-500" />
                <span>Explore Catalog</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-indigo-600 uppercase tracking-widest mb-2">Why KnowledgeFlow?</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Everything you need to learn effectively</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, idx) => (
              <motion.div key={idx} whileHover={{ y: -5 }} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 mb-6">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 relative overflow-hidden bg-indigo-900 text-center">
        <div className="absolute inset-0 opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to transform your career?</h2>
          <p className="text-xl text-indigo-200 mb-10">Sign up today and get access to our entire catalog of premium courses.</p>
          <button onClick={() => navigate('/signup')} className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-50 hover:shadow-xl hover:-translate-y-1 transition-all">
            Join KnowledgeFlow for Free
          </button>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-slate-950 py-8 text-center border-t border-slate-800">
        <p className="text-slate-500">© 2026 KnowledgeFlow LMS. All rights reserved.</p>
      </footer>
    </div>
  );
}
