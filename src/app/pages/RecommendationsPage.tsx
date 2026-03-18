import { motion } from 'motion/react';
import { MapPin, Phone, ExternalLink, Calendar, Heart, Stethoscope, Building2, Globe } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const screeningCenters = [
  {
    name: 'All India Institute of Medical Sciences (AIIMS)',
    location: 'Delhi',
    type: 'Government',
    services: ['Free Pap Smear', 'HPV Testing', 'Colposcopy', 'Vaccination'],
    phone: '011-26588500',
    website: 'https://www.aiims.edu',
  },
  {
    name: 'Tata Memorial Hospital',
    location: 'Mumbai, Maharashtra',
    type: 'Government',
    services: ['Screening', 'Treatment', 'HPV Vaccination', 'Counseling'],
    phone: '022-24177000',
    website: 'https://tmc.gov.in',
  },
  {
    name: 'Regional Cancer Centre',
    location: 'Thiruvananthapuram, Kerala',
    type: 'Government',
    services: ['Free Screening', 'Treatment', 'Follow-up Care'],
    phone: '0471-2522282',
    website: 'https://www.rcctvm.org',
  },
  {
    name: 'Cancer Institute (WIA)',
    location: 'Chennai, Tamil Nadu',
    type: 'Government',
    services: ['Screening', 'HPV Testing', 'Treatment'],
    phone: '044-24911526',
    website: 'https://www.cancerinstitutewia.org',
  },
];

const healthPrograms = [
  {
    title: 'National Cancer Control Programme',
    organization: 'Ministry of Health & Family Welfare, India',
    description: 'Provides free screening and early detection services for cervical cancer at government health facilities across India.',
    benefits: ['Free Pap smear tests', 'VIA screening', 'Treatment support', 'Follow-up care'],
    contact: 'Visit your nearest Primary Health Centre (PHC) or Community Health Centre (CHC)',
  },
  {
    title: 'HPV Vaccination Programme',
    organization: 'Universal Immunization Programme, India',
    description: 'HPV vaccine is now available for girls aged 9-14 years through the government immunization program.',
    benefits: ['Free vaccination for eligible girls', 'Protection against HPV types 16 & 18', 'Long-term cancer prevention'],
    contact: 'Contact your local Anganwadi or health center',
  },
  {
    title: 'Ayushman Bharat',
    organization: 'Government of India',
    description: 'Health insurance scheme covering cancer treatment including cervical cancer for eligible families.',
    benefits: ['Coverage up to ₹5 lakhs per family per year', 'Cashless treatment', 'No premium payment'],
    contact: 'Check eligibility at www.pmjay.gov.in',
  },
];

const preventiveCare = [
  {
    icon: Calendar,
    title: 'Regular Screening Schedule',
    recommendations: [
      'Ages 21-29: Pap smear every 3 years',
      'Ages 30-65: Pap + HPV test every 5 years OR Pap alone every 3 years',
      'After 65: Consult doctor if adequate prior testing',
      'High risk: More frequent screening as advised by doctor',
    ],
  },
  {
    icon: Stethoscope,
    title: 'When to See a Doctor',
    recommendations: [
      'Unusual vaginal bleeding (between periods, after sex, after menopause)',
      'Unusual vaginal discharge (watery, bloody, or with odor)',
      'Pelvic pain or pain during intercourse',
      'Any persistent symptoms lasting more than 2 weeks',
    ],
  },
  {
    icon: Heart,
    title: 'Lifestyle Modifications',
    recommendations: [
      'Quit smoking and avoid all tobacco products',
      'Maintain healthy weight through balanced diet',
      'Eat plenty of fruits and vegetables',
      'Practice safe sex and limit sexual partners',
      'Get regular physical activity (30 min, 5 days/week)',
    ],
  },
];

export function RecommendationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-pink-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-8">
            <div className="lg:col-span-2">
              <h1 className="text-3xl sm:text-4xl mb-4">Personalized Recommendations</h1>
              <p className="text-gray-600">
                Take action with these resources, screening centers, and preventive care guidelines tailored for you.
              </p>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg h-48 lg:h-auto">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1710074213379-2a9c2653046a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMG1lZGljYWwlMjBmYWNpbGl0eXxlbnwxfHx8fDE3NzI4NzEyNDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hospital medical facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="screening" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="screening">Screening Centers</TabsTrigger>
            <TabsTrigger value="programs">Health Programs</TabsTrigger>
            <TabsTrigger value="care">Preventive Care</TabsTrigger>
          </TabsList>

          {/* Screening Centers */}
          <TabsContent value="screening">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {screeningCenters.map((center, index) => (
                <motion.div
                  key={center.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full bg-white hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="p-2 bg-teal-100 rounded-lg">
                        <Building2 className="w-6 h-6 text-teal-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1">{center.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{center.location}</span>
                        </div>
                        <span className="inline-block mt-2 px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                          {center.type}
                        </span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Available Services:</p>
                      <div className="flex flex-wrap gap-2">
                        {center.services.map((service) => (
                          <span
                            key={service}
                            className="px-3 py-1 text-xs bg-purple-50 text-purple-700 rounded-full"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <a href={`tel:${center.phone}`} className="text-teal-600 hover:underline">
                          {center.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Globe className="w-4 h-4 text-gray-500" />
                        <a
                          href={center.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-600 hover:underline inline-flex items-center gap-1"
                        >
                          Visit Website
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <Button className="w-full bg-[var(--healthcare-teal)] hover:bg-[var(--healthcare-teal-dark)]">
                      Get Directions
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8"
            >
              <Card className="p-6 bg-blue-50 border-blue-200">
                <h3 className="mb-3">Find More Centers</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Visit your nearest Primary Health Centre (PHC), Community Health Centre (CHC), or District Hospital. 
                  Most government health facilities in India now offer free cervical cancer screening services under 
                  the National Cancer Control Programme.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm">
                    Search by State
                  </Button>
                  <Button variant="outline" size="sm">
                    Search by District
                  </Button>
                  <Button variant="outline" size="sm">
                    Private Hospitals
                  </Button>
                </div>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Health Programs */}
          <TabsContent value="programs">
            <div className="space-y-6">
              {healthPrograms.map((program, index) => (
                <motion.div
                  key={program.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-white">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg">
                        <Heart className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1">{program.title}</h3>
                        <p className="text-sm text-gray-600">{program.organization}</p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-4">{program.description}</p>

                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Key Benefits:</p>
                      <ul className="space-y-1">
                        {program.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                            <span className="text-green-500 mt-1">✓</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-teal-50 rounded-lg">
                      <p className="text-sm">
                        <strong>How to Access:</strong> {program.contact}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Preventive Care */}
          <TabsContent value="care">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {preventiveCare.map((item, index) => {
                const Icon = item.icon;
                
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-6 h-full bg-white">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-teal-100 rounded-lg">
                          <Icon className="w-6 h-6 text-teal-600" />
                        </div>
                        <h3>{item.title}</h3>
                      </div>

                      <ul className="space-y-3">
                        {item.recommendations.map((rec, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 flex-shrink-0" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Emergency Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="p-6 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
                <h3 className="mb-4">Emergency & Support Resources</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-lg">
                    <p className="font-medium mb-2">National Cancer Helpline</p>
                    <p className="text-2xl text-teal-600 mb-1">1800-11-4477</p>
                    <p className="text-xs text-gray-600">Toll-free • Available 24/7</p>
                  </div>
                  
                  <div className="p-4 bg-white rounded-lg">
                    <p className="font-medium mb-2">National Health Helpline</p>
                    <p className="text-2xl text-teal-600 mb-1">104</p>
                    <p className="text-xs text-gray-600">Toll-free • Medical assistance</p>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <p className="font-medium mb-2">Women's Helpline</p>
                    <p className="text-2xl text-teal-600 mb-1">181</p>
                    <p className="text-xs text-gray-600">Toll-free • 24/7 support</p>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <p className="font-medium mb-2">Emergency Services</p>
                    <p className="text-2xl text-teal-600 mb-1">108</p>
                    <p className="text-xs text-gray-600">Ambulance • Emergency care</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <Card className="p-8 bg-gradient-to-r from-teal-600 to-purple-600 text-white text-center">
            <h2 className="text-white mb-4">Need Personalized Guidance?</h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Our resources are here to help you take the next step. Don't hesitate to reach out to healthcare 
              professionals for personalized advice.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100">
                Find a Clinic
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Download Resources
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}