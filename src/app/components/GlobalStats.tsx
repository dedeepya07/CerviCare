import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const globalData = [
  { country: 'India', cases: 123907, deaths: 77348 },
  { country: 'China', cases: 109741, deaths: 59060 },
  { country: 'USA', cases: 13820, deaths: 4360 },
  { country: 'Indonesia', cases: 36633, deaths: 21003 },
  { country: 'Brazil', cases: 16710, deaths: 6627 },
];

const distributionData = [
  { name: 'Low-income countries', value: 45, color: '#f87171' },
  { name: 'Middle-income countries', value: 40, color: '#fbbf24' },
  { name: 'High-income countries', value: 15, color: '#4ade80' },
];

function AnimatedCounter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function GlobalStats() {
  return (
    <div className="space-y-8">
      {/* Key Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { end: 604000, suffix: '+', label: 'New Cases Annually', desc: 'Worldwide estimate (2020)', gradient: 'from-teal-50 to-teal-100', delay: 0 },
          { end: 342000, suffix: '+', label: 'Annual Deaths', desc: 'Preventable with early detection', gradient: 'from-red-50 to-red-100', delay: 0.1 },
          { end: 92, suffix: '%', label: 'Survival Rate', desc: 'When detected at early stage', gradient: 'from-green-50 to-green-100', delay: 0.2 },
          { end: 90, suffix: '%', label: 'Prevention Rate', desc: 'With HPV vaccination & screening', gradient: 'from-purple-50 to-purple-100', delay: 0.3 },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: stat.delay }}
            whileHover={{ y: -8, scale: 1.03 }}
          >
            <Card className={`p-6 bg-gradient-to-br ${stat.gradient} border-none relative overflow-hidden group`}>
              <motion.div
                className="absolute inset-0 bg-white/50"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <p className="text-sm text-gray-600 mb-2 relative z-10">{stat.label}</p>
              <motion.p
                className="text-3xl mb-1 relative z-10"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: stat.delay + 0.2, type: 'spring' }}
              >
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              </motion.p>
              <p className="text-xs text-gray-600 relative z-10">{stat.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <h3 className="mb-4">Top 5 Countries by New Cases (2020)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={globalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="country" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Bar dataKey="cases" fill="var(--healthcare-teal)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 mt-4 text-center">
                Source: WHO GLOBOCAN 2020
              </p>
            </Card>
          </motion.div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <h3 className="mb-4">Distribution by Country Income Level</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 mt-4 text-center">
                85% of deaths occur in low and middle-income countries
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      {/* Key Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.01 }}
      >
        <Card className="p-6 bg-blue-50 border-blue-200 hover:shadow-lg transition-shadow">
          <h3 className="mb-3">Key Insights</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {[
              'Cervical cancer is the 4th most common cancer in women globally',
              'Nearly 90% of deaths occur in low and middle-income countries due to lack of screening access',
              'WHO aims to eliminate cervical cancer with 90-70-90 targets by 2030',
              'Early detection through regular screening can prevent up to 80% of cervical cancers',
            ].map((insight, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-2"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="text-blue-600 mt-1"
                >
                  •
                </motion.span>
                <span>{insight}</span>
              </motion.li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </div>
  );
}