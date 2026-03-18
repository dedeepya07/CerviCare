import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const indiaStateData = [
  { state: 'Uttar Pradesh', cases: 18500, screeningRate: 12 },
  { state: 'Maharashtra', cases: 14200, screeningRate: 28 },
  { state: 'Bihar', cases: 12800, screeningRate: 8 },
  { state: 'West Bengal', cases: 11500, screeningRate: 15 },
  { state: 'Madhya Pradesh', cases: 10200, screeningRate: 10 },
  { state: 'Rajasthan', cases: 9800, screeningRate: 14 },
  { state: 'Tamil Nadu', cases: 8900, screeningRate: 35 },
  { state: 'Karnataka', cases: 8200, screeningRate: 32 },
  { state: 'Gujarat', cases: 7500, screeningRate: 22 },
  { state: 'Andhra Pradesh', cases: 7100, screeningRate: 18 },
];

const trendData = [
  { year: '2015', incidence: 27.0, mortality: 15.2 },
  { year: '2016', incidence: 26.8, mortality: 15.0 },
  { year: '2017', incidence: 26.5, mortality: 14.7 },
  { year: '2018', incidence: 26.2, mortality: 14.5 },
  { year: '2019', incidence: 25.8, mortality: 14.2 },
  { year: '2020', incidence: 25.4, mortality: 13.9 },
  { year: '2021', incidence: 25.0, mortality: 13.6 },
];

export function IndiaStats() {
  const [selectedState, setSelectedState] = useState<string | null>(null);

  const selectedStateData = indiaStateData.find(s => s.state === selectedState);

  return (
    <div className="space-y-8">
      {/* India Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-none">
            <p className="text-sm text-gray-600 mb-2">Annual Cases in India</p>
            <p className="text-3xl mb-1">123,907</p>
            <p className="text-xs text-gray-600">~1 in 5 global cases</p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-6 bg-gradient-to-br from-red-50 to-red-100 border-none">
            <p className="text-sm text-gray-600 mb-2">Annual Deaths</p>
            <p className="text-3xl mb-1">77,348</p>
            <p className="text-xs text-gray-600">1 woman every 7 minutes</p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 border-none">
            <p className="text-sm text-gray-600 mb-2">Screening Coverage</p>
            <p className="text-3xl mb-1">18%</p>
            <p className="text-xs text-gray-600">Target: 70% by 2030</p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-none">
            <p className="text-sm text-gray-600 mb-2">HPV Vaccination</p>
            <p className="text-3xl mb-1">Available</p>
            <p className="text-xs text-gray-600">For girls 9-14 years</p>
          </Card>
        </motion.div>
      </div>

      {/* Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Card className="p-6">
          <h3 className="mb-4">Cervical Cancer Trends in India (per 100,000 women)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorIncidence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--healthcare-coral)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--healthcare-coral)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMortality" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--healthcare-teal)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--healthcare-teal)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="incidence" 
                stroke="var(--healthcare-coral)" 
                fillOpacity={1} 
                fill="url(#colorIncidence)" 
                name="Incidence Rate"
              />
              <Area 
                type="monotone" 
                dataKey="mortality" 
                stroke="var(--healthcare-teal)" 
                fillOpacity={1} 
                fill="url(#colorMortality)" 
                name="Mortality Rate"
              />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-500 mt-4 text-center">
            Showing positive trend with increased awareness and screening programs
          </p>
        </Card>
      </motion.div>

      {/* State-level Data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <Card className="p-6">
            <h3 className="mb-4">State-wise Cases & Screening Rates</h3>
            <div className="space-y-3">
              {indiaStateData.map((state, index) => (
                <motion.button
                  key={state.state}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => setSelectedState(state.state)}
                  className={`w-full text-left p-4 rounded-lg transition-all hover:shadow-md ${
                    selectedState === state.state
                      ? 'bg-[var(--healthcare-teal)] text-white'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{state.state}</span>
                    <span className="text-sm">{state.cases.toLocaleString()} cases</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        selectedState === state.state ? 'bg-white' : 'bg-[var(--healthcare-teal)]'
                      }`}
                      style={{ width: `${(state.screeningRate / 50) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs mt-1 opacity-80">
                    Screening rate: {state.screeningRate}%
                  </div>
                </motion.button>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-6 h-full">
            <h3 className="mb-4">State Details</h3>
            {selectedStateData ? (
              <div className="space-y-4">
                <div>
                  <p className="text-2xl mb-1">{selectedStateData.state}</p>
                  <p className="text-sm text-gray-600">Click a state to view details</p>
                </div>
                
                <div className="space-y-3">
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <p className="text-sm text-gray-600">Estimated Annual Cases</p>
                    <p className="text-2xl">{selectedStateData.cases.toLocaleString()}</p>
                  </div>
                  
                  <div className="p-3 bg-teal-50 rounded-lg">
                    <p className="text-sm text-gray-600">Screening Coverage</p>
                    <p className="text-2xl">{selectedStateData.screeningRate}%</p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="text-sm">
                      {selectedStateData.screeningRate < 20 ? (
                        <span className="text-red-600">Needs improvement</span>
                      ) : selectedStateData.screeningRate < 30 ? (
                        <span className="text-yellow-600">Moderate coverage</span>
                      ) : (
                        <span className="text-green-600">Good coverage</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <p className="text-center">Select a state to view<br />detailed information</p>
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Key Insights for India */}
      <Card className="p-6 bg-orange-50 border-orange-200">
        <h3 className="mb-3">Key Insights for India</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-1">•</span>
            <span>India accounts for <strong>nearly 1 in 5</strong> cervical cancer cases globally</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-1">•</span>
            <span>The National Cancer Control Programme provides <strong>free screening</strong> at government health centers</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-1">•</span>
            <span>HPV vaccination is now included in the <strong>Universal Immunization Programme</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-orange-600 mt-1">•</span>
            <span>Southern states generally show <strong>higher screening rates</strong> and better outcomes</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
