import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Download, Share2, AlertCircle, CheckCircle, Info, ArrowRight, Phone, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

interface RiskLevel {
  level: 'Low' | 'Moderate' | 'High';
  color: string;
  bgColor: string;
  icon: typeof CheckCircle;
  message: string;
  description: string;
}

const riskLevels: Record<string, RiskLevel> = {
  low: {
    level: 'Low',
    color: 'text-green-600',
    bgColor: 'from-green-50 to-green-100',
    icon: CheckCircle,
    message: 'Your risk appears to be relatively low',
    description: 'Based on your responses, you have several protective factors and are following good preventive practices.',
  },
  moderate: {
    level: 'Moderate',
    color: 'text-yellow-600',
    bgColor: 'from-yellow-50 to-yellow-100',
    icon: Info,
    message: 'Your risk is in the moderate range',
    description: 'There are some factors that may increase your risk. Regular screening and lifestyle changes can help reduce it.',
  },
  high: {
    level: 'High',
    color: 'text-red-600',
    bgColor: 'from-red-50 to-red-100',
    icon: AlertCircle,
    message: 'Your risk appears to be elevated',
    description: 'Multiple risk factors were identified. We strongly recommend consulting with a healthcare provider soon.',
  },
};

export function ResultsPage() {
  const navigate = useNavigate();
  const [results, setResults] = useState<any>(null);
  const [riskLevel, setRiskLevel] = useState<RiskLevel | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('riskAssessment');
    if (!stored) {
      navigate('/risk-test');
      return;
    }

    const data = JSON.parse(stored);
    setResults(data);

    // Determine risk level based on total risk score
    if (data.totalRisk <= 5) {
      setRiskLevel(riskLevels.low);
    } else if (data.totalRisk <= 12) {
      setRiskLevel(riskLevels.moderate);
    } else {
      setRiskLevel(riskLevels.high);
    }
  }, [navigate]);

  if (!results || !riskLevel) {
    return null;
  }

  const Icon = riskLevel.icon;
  const riskPercentage = Math.min((results.totalRisk / 20) * 100, 100);

  const getRecommendations = () => {
    const recommendations = [];

    if (results.answers.screening === 'never' || results.answers.screening === 'over-5') {
      recommendations.push({
        title: 'Schedule a Screening Appointment',
        priority: 'high',
        description: 'You should schedule a Pap smear or HPV test as soon as possible. Regular screening is the most effective way to prevent cervical cancer.',
        action: 'Find a clinic near you',
      });
    }

    if (results.answers['hpv-vaccine'] === 'no' || results.answers['hpv-vaccine'] === 'unsure') {
      recommendations.push({
        title: 'Consider HPV Vaccination',
        priority: 'medium',
        description: 'Talk to your healthcare provider about the HPV vaccine. It can significantly reduce your risk even if you\'re already sexually active.',
        action: 'Learn about HPV vaccine',
      });
    }

    if (results.answers.smoking === 'current') {
      recommendations.push({
        title: 'Smoking Cessation Support',
        priority: 'high',
        description: 'Smoking doubles the risk of cervical cancer. We can connect you with resources to help you quit.',
        action: 'Get quit smoking resources',
      });
    }

    if (results.answers.symptoms && Array.isArray(results.answers.symptoms) && 
        results.answers.symptoms.some(s => ['bleeding', 'discharge', 'pain'].includes(s))) {
      recommendations.push({
        title: 'Consult a Healthcare Provider Soon',
        priority: 'urgent',
        description: 'You reported symptoms that should be evaluated by a doctor. While these symptoms can have many causes, it\'s important to get them checked.',
        action: 'Find a doctor',
      });
    }

    recommendations.push({
      title: 'Maintain a Healthy Lifestyle',
      priority: 'medium',
      description: 'A diet rich in fruits and vegetables, regular exercise, and maintaining a healthy weight can help reduce your risk.',
      action: 'View healthy living tips',
    });

    return recommendations;
  };

  const recommendations = getRecommendations();

  const handleDownload = () => {
    // Create a simple text version of the results
    const text = `
Cervical Cancer Risk Assessment Results
Generated: ${new Date(results.date).toLocaleDateString()}

Risk Level: ${riskLevel.level}
${riskLevel.message}

Recommendations:
${recommendations.map((rec, i) => `${i + 1}. ${rec.title}\n   ${rec.description}`).join('\n\n')}

Important: This is not a medical diagnosis. Please consult healthcare professionals for medical advice.
    `;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cervical-cancer-risk-assessment.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Cervical Cancer Risk Assessment',
          text: 'I just completed a cervical cancer risk assessment. Learn about your risk and prevention strategies.',
          url: window.location.origin,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-pink-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl mb-3">Your Risk Assessment Results</h1>
          <p className="text-gray-600">Generated on {new Date(results.date).toLocaleDateString()}</p>
        </motion.div>

        {/* Risk Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className={`p-8 mb-8 bg-gradient-to-br ${riskLevel.bgColor} border-2`}>
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-white rounded-full">
                <Icon className={`w-8 h-8 ${riskLevel.color}`} />
              </div>
              <div className="flex-1">
                <h2 className={riskLevel.color}>{riskLevel.level} Risk</h2>
                <p className="text-lg mb-2">{riskLevel.message}</p>
                <p className="text-sm text-gray-700">{riskLevel.description}</p>
              </div>
            </div>

            {/* Visual Risk Indicator */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Risk Level</span>
                <span className={riskLevel.color}>{riskLevel.level}</span>
              </div>
              <Progress value={riskPercentage} className="h-3" />
              <div className="flex justify-between text-xs text-gray-600">
                <span>Low</span>
                <span>Moderate</span>
                <span>High</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-8"
        >
          <Button
            onClick={handleDownload}
            variant="outline"
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Download Results
          </Button>
          
          <Button
            onClick={handleShare}
            variant="outline"
            className="gap-2"
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>

          <Button
            asChild
            variant="outline"
            className="gap-2"
          >
            <Link to="/risk-test">
              Retake Assessment
            </Link>
          </Button>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <h2 className="mb-4">Personalized Recommendations</h2>
          <div className="space-y-4">
            {recommendations.map((rec, index) => {
              const priorityColors = {
                urgent: 'border-red-300 bg-red-50',
                high: 'border-orange-300 bg-orange-50',
                medium: 'border-yellow-300 bg-yellow-50',
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                >
                  <Card className={`p-6 border-2 ${priorityColors[rec.priority as keyof typeof priorityColors] || 'border-gray-200'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3>{rec.title}</h3>
                          {rec.priority === 'urgent' && (
                            <span className="px-2 py-1 text-xs bg-red-200 text-red-800 rounded-full">
                              Urgent
                            </span>
                          )}
                          {rec.priority === 'high' && (
                            <span className="px-2 py-1 text-xs bg-orange-200 text-orange-800 rounded-full">
                              High Priority
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 mb-3">{rec.description}</p>
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="gap-2"
                        >
                          <Link to="/recommendations">
                            {rec.action}
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-8"
        >
          <Card className="p-6">
            <h3 className="mb-4">Next Steps</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button
                asChild
                className="bg-[var(--healthcare-teal)] hover:bg-[var(--healthcare-teal-dark)] h-auto py-4 justify-start"
              >
                <Link to="/recommendations" className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium">View Full Recommendations</div>
                    <div className="text-xs opacity-90">Personalized action plan</div>
                  </div>
                </Link>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-4 justify-start"
              >
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium">Contact Helpline</div>
                    <div className="text-xs text-gray-600">1800-11-4477</div>
                  </div>
                </div>
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Understanding Your Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="mb-4">Understanding Your Results</h3>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What does my risk level mean?</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-gray-700">
                    Your risk level is based on known risk factors for cervical cancer, including screening history, 
                    HPV vaccination status, lifestyle factors, and medical history. A higher risk level means you have 
                    more factors that are associated with increased cervical cancer risk, but it does NOT mean you have 
                    or will develop cancer.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>How accurate is this assessment?</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-gray-700 mb-2">
                    This assessment is based on established risk factors from medical research. However, it is a 
                    screening tool, not a diagnostic test. Only a healthcare provider can diagnose cervical cancer 
                    through proper medical examination and testing.
                  </p>
                  <p className="text-sm text-gray-700">
                    The assessment may not account for all individual circumstances, and risk can change over time.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>What should I do next?</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-gray-700">
                    Follow the personalized recommendations above. The most important step is to ensure you're getting 
                    regular screening (Pap smears or HPV tests) as recommended for your age group. If you haven't been 
                    screened recently or if you have symptoms, schedule an appointment with a healthcare provider.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>Can I reduce my risk?</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-gray-700">
                    Yes! Many risk factors are modifiable. Getting the HPV vaccine, having regular screenings, 
                    quitting smoking, practicing safe sex, and maintaining a healthy lifestyle can all significantly 
                    reduce your risk. Early detection through screening can prevent up to 80% of cervical cancers.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-gray-700">
              <p className="font-medium mb-1">Important Medical Disclaimer</p>
              <p>
                This risk assessment is for educational purposes only and does not constitute medical advice, 
                diagnosis, or treatment. Always seek the advice of qualified health providers with any questions 
                you may have regarding a medical condition. Never disregard professional medical advice or delay 
                in seeking it because of information from this assessment.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}