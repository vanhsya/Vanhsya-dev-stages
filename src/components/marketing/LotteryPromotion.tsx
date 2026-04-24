import React from 'react';
import { motion } from 'framer-motion';

interface LotteryPromotionProps {
  className?: string;
}

export default function LotteryPromotion({ className = '' }: LotteryPromotionProps) {
  return (
    <section className={`py-20 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-6xl mb-6">🎰</div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Immigration Success Lottery
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Win a FREE premium consultation with our expert immigration advisors! 
              Every month, we give away 10 premium consultation packages worth $500 each.
            </p>
            
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30 mb-8">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="text-white">
                  <div className="text-3xl font-bold mb-2">10</div>
                  <div className="text-sm opacity-90">Winners Each Month</div>
                </div>
                <div className="text-white">
                  <div className="text-3xl font-bold mb-2">$500</div>
                  <div className="text-sm opacity-90">Value Per Package</div>
                </div>
                <div className="text-white">
                  <div className="text-3xl font-bold mb-2">95%</div>
                  <div className="text-sm opacity-90">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <button className="bg-white text-orange-600 font-bold px-8 py-4 rounded-full text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Enter Lottery Now
              </button>
              <button className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-white hover:text-orange-600 transition-all duration-300">
                Learn More
              </button>
            </div>

            <p className="text-sm text-white/80">
              No purchase necessary. Winners announced monthly. Terms and conditions apply.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}