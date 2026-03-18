import { motion } from 'motion/react';
import { Syringe, Microscope, HeartPulse, Users } from 'lucide-react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const preventionStrategies = [
  {
    icon: Syringe,
    title: 'HPV Vaccination',
    color: 'from-purple-500 to-pink-500',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    points: [
      'Recommended for girls aged 9-14 years',
      'Protects against HPV types 16 and 18 (cause 70% of cervical cancers)',
      'Available at government health centers in India',
      'Safe and effective with long-lasting protection',
      'Can also benefit women up to age 45',
    ],
  },
  {
    icon: Microscope,
    title: 'Regular Screening',
    color: 'from-teal-500 to-cyan-500',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    points: [
      'Pap smear test: Every 3 years for women 21-65',
      'HPV test: Every 5 years for women 30-65',
      'VIA (Visual Inspection with Acetic Acid): Available in India',
      'Free screening at government health centers',
      'Early detection can prevent 80% of cervical cancers',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Healthy Lifestyle',
    color: 'from-green-500 to-emerald-500',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    points: [
      'Quit smoking and avoid tobacco products',
      'Maintain a healthy weight through diet and exercise',
      'Eat a diet rich in fruits and vegetables',
      'Practice safe sex and use condoms',
      'Limit number of sexual partners',
    ],
  },
  {
    icon: Users,
    title: 'Awareness & Education',
    color: 'from-orange-500 to-red-500',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    points: [
      'Learn about cervical cancer risk factors',
      'Understand the importance of screening',
      'Share information with family and friends',
      'Join support groups and community programs',
      'Consult healthcare providers for personalized advice',
    ],
  },
];

export function PreventionSection() {
  return (
    <div className="space-y-8">
      {/* Featured Image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl overflow-hidden shadow-xl mb-8"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1597079997518-cd1fa15d42e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbGlmZXN0eWxlJTIwd29tYW4lMjBleGVyY2lzZXxlbnwxfHx8fDE3NzI4NzEyNDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Healthy lifestyle for cancer prevention"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
          <div className="p-8">
            <h3 className="text-white text-2xl mb-2">Prevention Starts with Healthy Choices</h3>
            <p className="text-white/90">Regular exercise, balanced nutrition, and preventive care make a difference</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {preventionStrategies.map((strategy, index) => {
          const Icon = strategy.icon;
          
          return (
            <motion.div
              key={strategy.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl ${strategy.iconBg}`}>
                    <Icon className={`w-8 h-8 ${strategy.iconColor}`} />
                  </div>
                  <div>
                    <h3 className={`bg-gradient-to-r ${strategy.color} bg-clip-text text-transparent mb-2`}>
                      {strategy.title}
                    </h3>
                  </div>
                </div>

                <ul className="space-y-2">
                  {strategy.points.map((point, pointIndex) => (
                    <motion.li
                      key={pointIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 + pointIndex * 0.05 }}
                      className="flex items-start gap-2 text-sm"
                    >
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${strategy.iconBg} flex-shrink-0`} />
                      <span className="text-gray-700">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Screening Timeline */}
      <Card className="p-6 bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200">
        <h3 className="mb-6 text-center">Recommended Screening Timeline</h3>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-teal-300 md:left-1/2" />

          <div className="space-y-8">
            {[
              {
                age: '9-14 years',
                title: 'HPV Vaccination',
                description: 'Ideal time for HPV vaccination before sexual activity begins',
                position: 'left',
              },
              {
                age: '21-29 years',
                title: 'Start Pap Smears',
                description: 'Pap test every 3 years to detect abnormal cells',
                position: 'right',
              },
              {
                age: '30-65 years',
                title: 'Pap + HPV Test',
                description: 'Combined testing every 5 years or Pap alone every 3 years',
                position: 'left',
              },
              {
                age: '65+ years',
                title: 'Consult Doctor',
                description: 'May stop screening if adequate prior testing with normal results',
                position: 'right',
              },
            ].map((item, index) => (
              <motion.div
                key={item.age}
                initial={{ opacity: 0, x: item.position === 'left' ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center gap-4 ${
                  item.position === 'right' ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={`flex-1 ${item.position === 'right' ? 'md:text-right' : ''}`}>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="font-semibold text-teal-600 mb-1">{item.age}</p>
                    <p className="font-medium mb-1">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
                
                <div className="w-4 h-4 rounded-full bg-teal-500 border-4 border-white shadow-md z-10 flex-shrink-0" />
                
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </Card>

      {/* Call to Action */}
      <Card className="p-8 bg-gradient-to-r from-teal-600 to-purple-600 text-white text-center">
        <h3 className="text-white mb-3">Prevention is in Your Hands</h3>
        <p className="text-white/90 mb-6 max-w-2xl mx-auto">
          Regular screening and HPV vaccination can prevent up to 90% of cervical cancers. 
          Take the first step today by assessing your risk and understanding your options.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg">
            <p className="text-3xl mb-1">90%</p>
            <p className="text-sm text-white/80">Preventable with screening + vaccination</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg">
            <p className="text-3xl mb-1">92%</p>
            <p className="text-sm text-white/80">Survival rate when detected early</p>
          </div>
        </div>
      </Card>
    </div>
  );
}