import React from 'react';
import { BookOpen, Target, Heart, ArrowRight, Sparkles, Crown, Star, Shield, CheckCircle, Lightbulb, Compass, Zap } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-red-800/10 to-yellow-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-yellow-600/10 to-red-800/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-yellow-600/5 to-amber-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 text-center px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-600 to-amber-600 text-black font-bold px-6 py-3 rounded-full text-sm mb-8 shadow-2xl">
            <BookOpen className="w-5 h-5" />
            Choose Your Journal. Step Into Clarity.
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
            Whether you're just beginning or 
            <br />
            <span className="bg-gradient-to-r from-yellow-600 via-red-800 to-yellow-600 bg-clip-text text-transparent">
              sharpening your leadership edge
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-12 font-semibold leading-relaxed">
            These guided journals help you:
          </p>

          {/* Benefits List */}
          <div className="max-w-2xl mx-auto mb-16">
            <div className="space-y-6">
              {[
                { icon: Heart, text: "Hear God clearly", color: "from-red-800 to-yellow-600" },
                { icon: Sparkles, text: "Grow deeper day by day", color: "from-yellow-600 to-red-800" },
                { icon: Target, text: "Take courageous, consistent action", color: "from-red-800 to-yellow-600" }
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-gray-200 shadow-lg">
                  <div className={`p-3 bg-gradient-to-r ${item.color} rounded-xl shadow-lg`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-800">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journals Showcase */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Vision Builders Journal */}
          <div className="group relative">
            {/* Glowing Border Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-800 via-yellow-600 to-red-800 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl blur-lg opacity-50"></div>
                  <div className="relative p-4 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl shadow-xl">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-blue-500/20 px-3 py-1 rounded-full text-blue-700 text-sm font-bold mb-2">
                    <Sparkles className="w-4 h-4" />
                    BEGINNER FRIENDLY
                  </div>
                  <h3 className="text-3xl font-black text-gray-800">Vision Builders Journal</h3>
                  <p className="text-blue-700 font-bold text-lg">31-Day Devotional to Spark Direction + Momentum</p>
                </div>
              </div>

              {/* Quote */}
              <div className="relative bg-gradient-to-r from-blue-50 to-gray-50 p-6 rounded-2xl mb-8 border border-blue-200">
                <div className="absolute top-2 left-4 text-blue-400 text-4xl font-bold">"</div>
                <p className="text-lg font-semibold text-gray-700 pl-8 italic">
                  Start where you are—God's vision is bigger than your confusion.
                </p>
              </div>

              {/* Benefits */}
              <div className="mb-8">
                <h4 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-3">
                  <Lightbulb className="w-6 h-6 text-blue-600" />
                  You'll Experience:
                </h4>
                <div className="space-y-4">
                  {[
                    { icon: "✝", text: "A daily Scripture with a brief real-life insight" },
                    { icon: "⚙", text: "One simple action step to practice each day" },
                    { icon: "⊕", text: "Guided space to capture what God is saying" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-semibold text-gray-700 text-lg">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perfect For */}
              <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-2xl p-6 mb-8 border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-5 h-5 text-blue-600" />
                  <span className="font-black text-gray-800 text-lg">Best for:</span>
                </div>
                <p className="text-gray-700 font-semibold text-lg">
                  Young adults, new believers, or anyone craving clarity and forward momentum with God.
                </p>
              </div>

              {/* CTA Button */}
              <a 
                href="https://clearvisionleader.com/product/30-day-vision-builders-journal/"
                className="group/btn relative block w-full"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl blur opacity-75 group-hover/btn:opacity-100 transition duration-300"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-black py-6 px-8 rounded-2xl shadow-2xl transition-all duration-300 transform group-hover/btn:-translate-y-2 text-center text-xl">
                  <div className="flex items-center justify-center gap-3">
                    <BookOpen className="w-6 h-6" />
                    Start Vision Builders
                    <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Clear Vision Workbook */}
          <div className="group relative">
            {/* Glowing Border Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-800 via-yellow-600 to-red-800 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-600 rounded-2xl blur-lg opacity-50"></div>
                  <div className="relative p-4 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl shadow-xl">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-red-500/20 px-3 py-1 rounded-full text-red-700 text-sm font-bold mb-2">
                    <Crown className="w-4 h-4" />
                    LEADERSHIP LEVEL
                  </div>
                  <h3 className="text-3xl font-black text-gray-800">Clear Vision Workbook Companion</h3>
                  <p className="text-red-800 font-bold text-lg">30-Day Leadership Workbook for Focused Clarity</p>
                </div>
              </div>

              {/* Quote */}
              <div className="relative bg-gradient-to-r from-red-50 to-gray-50 p-6 rounded-2xl mb-8 border border-red-300">
                <div className="absolute top-2 left-4 text-red-600 text-4xl font-bold">"</div>
                <p className="text-lg font-semibold text-gray-700 pl-8 italic">
                  Process what you hear, plan what you'll do, and lead with confidence.
                </p>
              </div>

              {/* Benefits */}
              <div className="mb-8">
                <h4 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-3">
                  <Compass className="w-6 h-6 text-red-800" />
                  You'll Experience:
                </h4>
                <div className="space-y-4">
                  {[
                    { icon: "⌕", text: "Strategic prompts that sharpen focus and faith" },
                    { icon: "◎", text: "Guided pages to process decisions and next steps" },
                    { icon: "↻", text: "Daily reflections to realign with God's bigger vision" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4 bg-red-50 p-4 rounded-xl border border-red-100">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-semibold text-gray-700 text-lg">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perfect For */}
              <div className="bg-gradient-to-r from-red-100 to-red-50 rounded-2xl p-6 mb-8 border border-red-300">
                <div className="flex items-center gap-2 mb-3">
                  <Crown className="w-5 h-5 text-red-800" />
                  <span className="font-black text-gray-800 text-lg">Best for:</span>
                </div>
                <p className="text-gray-700 font-semibold text-lg">
                  Pastors, founders, and purpose-driven professionals ready to move from ideas to execution—confidently.
                </p>
              </div>

              {/* CTA Button */}
              <a 
                href="https://clearvisionleader.com/product/clear-vision-workbook-companion/"
                className="group/btn relative block w-full"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-red-800 to-red-900 rounded-2xl blur opacity-75 group-hover/btn:opacity-100 transition duration-300"></div>
                <div className="relative bg-gradient-to-r from-red-800 to-red-900 hover:from-red-900 hover:to-red-950 text-white font-black py-6 px-8 rounded-2xl shadow-2xl transition-all duration-300 transform group-hover/btn:-translate-y-2 text-center text-xl">
                  <div className="flex items-center justify-center gap-3">
                    <Crown className="w-6 h-6" />
                    Explore the Workbook Companion
                    <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            Join the 
            <span className="bg-gradient-to-r from-yellow-600 to-red-800 bg-clip-text text-transparent"> MOVEMENT!</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Thousands are already experiencing breakthrough. Your turn is NOW!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { 
              icon: Star, 
              number: "4.9/5",
              label: "Rating", 
              gradient: "from-yellow-600 to-amber-600",
              description: "Average customer satisfaction"
            },
            { 
              icon: Zap, 
              number: "30 Days", 
              label: "To Breakthrough", 
              gradient: "from-red-800 to-yellow-600",
              description: "Average time to see results"
            },
            { 
              icon: Shield, 
              number: "100%", 
              label: "Guaranteed", 
              gradient: "from-yellow-600 to-red-800",
              description: "Money-back guarantee"
            }
          ].map((stat, index) => (
            <div key={index} className="group relative">
              <div className={`absolute -inset-1 bg-gradient-to-r ${stat.gradient} rounded-2xl blur opacity-50 group-hover:opacity-75 transition duration-300`}></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-200 shadow-lg">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-2xl mb-4 shadow-2xl`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-black text-gray-900 mb-2">{stat.number}</div>
                <div className="text-lg font-bold text-gray-700 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Highlights */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              quote: "This journal literally changed my life! I went from confused to confident in just 30 days!",
              name: "Sarah M.",
              role: "Young Professional",
              gradient: "from-red-500/20 to-yellow-500/20"
            },
            {
              quote: "As a leader, this workbook gave me the clarity I needed to make bold decisions with confidence.",
              name: "Marcus T.",
              role: "Business Owner",
              gradient: "from-yellow-500/20 to-red-500/20"
            },
            {
              quote: "Finally found my purpose! These journals are pure gold for anyone seeking direction.",
              name: "Jennifer L.",
              role: "Ministry Leader",
              gradient: "from-red-500/20 to-yellow-500/20"
            }
          ].map((testimonial, index) => (
            <div key={index} className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg`}>
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-600 fill-current" />
                ))}
              </div>
              <p className="text-gray-800 font-semibold mb-4 italic">"{testimonial.quote}"</p>
              <div>
                <div className="font-bold text-gray-900">{testimonial.name}</div>
                <div className="text-gray-600 text-sm">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-yellow-600 via-red-800 to-yellow-600 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
          <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl p-12 text-center border border-gray-200 shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
              Choose Your Journal.
              <br />
              <span className="bg-gradient-to-r from-yellow-600 via-red-800 to-yellow-600 bg-clip-text text-transparent">
                Step Into Clarity!
              </span>
            </h2>
            
            <p className="text-2xl text-gray-700 max-w-4xl mx-auto mb-12 font-semibold">
              Your breakthrough is waiting. 
              <span className="text-yellow-600 font-black">Choose your journal and transform your life TODAY!</span>
            </p>

            <div className="flex flex-col lg:flex-row gap-6 justify-center max-w-4xl mx-auto">
              <a 
                href="https://clearvisionleader.com/product/30-day-vision-builders-journal/"
                className="group relative flex-1"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-black py-6 px-8 rounded-2xl shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                  <div className="flex items-center justify-center gap-3 text-xl">
                    <BookOpen className="w-6 h-6" />
                    Start Vision Builders
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                  <div className="text-sm opacity-90 mt-2">31-Day Devotional</div>
                </div>
              </a>
              
              <a 
                href="https://clearvisionleader.com/product/clear-vision-workbook-companion/"
                className="group relative flex-1"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-red-800 to-red-900 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative bg-gradient-to-r from-red-800 to-red-900 hover:from-red-900 hover:to-red-950 text-white font-black py-6 px-8 rounded-2xl shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                  <div className="flex items-center justify-center gap-3 text-xl">
                    <Crown className="w-6 h-6" />
                    Explore Workbook Companion
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                  <div className="text-sm opacity-90 mt-2">30-Day Leadership Workbook</div>
                </div>
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4 text-gray-600">
              <Shield className="w-6 h-6 text-yellow-600" />
              <span className="font-semibold">30-Day Money-Back Guarantee</span>
              <span className="text-gray-400">•</span>
              <span className="font-semibold">Instant Digital Access</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;