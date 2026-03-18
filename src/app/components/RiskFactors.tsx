import { motion } from 'motion/react';
import { AlertCircle, Shield, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from './ui/card';

const riskFactors = [
  {
    category: 'High Risk',
    icon: TrendingUp,
    color: 'red',
    factors: [
      { name: 'HPV Infection', description: 'Human Papillomavirus is the primary cause of cervical cancer' },
      { name: 'Lack of Screening', description: 'Not getting regular Pap smears or HPV tests' },
      { name: 'Smoking', description: 'Tobacco use doubles the risk of cervical cancer' },
      { name: 'Weakened Immune System', description: 'HIV/AIDS or immunosuppressive medications' },
      { name: 'Multiple Sexual Partners', description: 'Increases exposure to HPV' },
    ],
  },
  {
    category: 'Moderate Risk',
    icon: AlertCircle,
    color: 'yellow',
    factors: [
      { name: 'Long-term Oral Contraceptive Use', description: 'Use for more than 5 years may slightly increase risk' },
      { name: 'Multiple Pregnancies', description: 'Having 3 or more full-term pregnancies' },
      { name: 'Young Age at First Pregnancy', description: 'First full-term pregnancy before age 17' },
      { name: 'Family History', description: 'Mother or sister with cervical cancer' },
      { name: 'Poor Nutrition', description: 'Diet low in fruits and vegetables' },
    ],
  },
  {
    category: 'Protective Factors',
    icon: Shield,
    color: 'green',
    factors: [
      { name: 'HPV Vaccination', description: 'Protects against high-risk HPV types' },
      { name: 'Regular Screening', description: 'Pap smears and HPV tests can detect precancerous changes' },
      { name: 'Safe Sexual Practices', description: 'Condom use and limiting partners' },
      { name: 'Not Smoking', description: 'Avoiding tobacco in all forms' },
      { name: 'Healthy Lifestyle', description: 'Balanced diet and regular exercise' },
    ],
  },
];

const colorMap = {
  red: {
    bg: 'from-red-50 to-red-100',
    text: 'text-red-600',
    border: 'border-red-200',
    icon: 'text-red-500',
  },
  yellow: {
    bg: 'from-yellow-50 to-yellow-100',
    text: 'text-yellow-600',
    border: 'border-yellow-200',
    icon: 'text-yellow-500',
  },
  green: {
    bg: 'from-green-50 to-green-100',
    text: 'text-green-600',
    border: 'border-green-200',
    icon: 'text-green-500',
  },
};

export function RiskFactors() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {riskFactors.map((category, categoryIndex) => {
        const Icon = category.icon;
        const colors = colorMap[category.color as keyof typeof colorMap];
        
        return (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
          >
            <Card className={`p-6 bg-gradient-to-br ${colors.bg} border-2 ${colors.border} h-full`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 bg-white rounded-lg ${colors.icon}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className={colors.text}>{category.category}</h3>
              </div>

              <div className="space-y-3">
                {category.factors.map((factor, index) => (
                  <motion.div
                    key={factor.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + index * 0.05 }}
                    className="bg-white/80 backdrop-blur-sm p-3 rounded-lg"
                  >
                    <p className="font-medium text-sm mb-1">{factor.name}</p>
                    <p className="text-xs text-gray-600">{factor.description}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
