import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';

interface Question {
  id: string;
  question: string;
  type: 'single' | 'multiple';
  options: { value: string; label: string; risk?: number }[];
  reassurance?: string;
}

const questions: Question[] = [
  {
    id: 'age',
    question: 'What is your age?',
    type: 'single',
    options: [
      { value: 'under-21', label: 'Under 21 years', risk: 0 },
      { value: '21-29', label: '21-29 years', risk: 1 },
      { value: '30-45', label: '30-45 years', risk: 2 },
      { value: '46-65', label: '46-65 years', risk: 3 },
      { value: 'over-65', label: 'Over 65 years', risk: 2 },
    ],
    reassurance: 'Age helps us understand your screening recommendations.',
  },
  {
    id: 'screening',
    question: 'When was your last Pap smear or HPV test?',
    type: 'single',
    options: [
      { value: 'never', label: 'Never had one', risk: 5 },
      { value: 'over-5', label: 'More than 5 years ago', risk: 4 },
      { value: '3-5', label: '3-5 years ago', risk: 3 },
      { value: '1-3', label: '1-3 years ago', risk: 1 },
      { value: 'under-1', label: 'Within the past year', risk: 0 },
    ],
    reassurance: 'Regular screening is the most effective way to prevent cervical cancer. This information is confidential.',
  },
  {
    id: 'hpv-vaccine',
    question: 'Have you received the HPV vaccine?',
    type: 'single',
    options: [
      { value: 'complete', label: 'Yes, completed all doses', risk: -2 },
      { value: 'partial', label: 'Yes, but not all doses', risk: -1 },
      { value: 'no', label: 'No', risk: 2 },
      { value: 'unsure', label: 'Not sure', risk: 1 },
    ],
    reassurance: 'The HPV vaccine significantly reduces your risk. It\'s never too late to ask your doctor about vaccination.',
  },
  {
    id: 'smoking',
    question: 'Do you smoke or use tobacco products?',
    type: 'single',
    options: [
      { value: 'never', label: 'Never', risk: 0 },
      { value: 'former', label: 'Former smoker (quit more than 1 year ago)', risk: 1 },
      { value: 'current', label: 'Current smoker', risk: 3 },
    ],
    reassurance: 'Smoking doubles the risk of cervical cancer. We can provide resources to help you quit.',
  },
  {
    id: 'symptoms',
    question: 'Have you experienced any of the following symptoms? (Select all that apply)',
    type: 'multiple',
    options: [
      { value: 'none', label: 'None of these', risk: 0 },
      { value: 'bleeding', label: 'Unusual vaginal bleeding (between periods or after sex)', risk: 3 },
      { value: 'discharge', label: 'Unusual vaginal discharge', risk: 2 },
      { value: 'pain', label: 'Pelvic pain during intercourse', risk: 2 },
      { value: 'back-pain', label: 'Unexplained lower back pain', risk: 1 },
    ],
    reassurance: 'These symptoms can have many causes. If you selected any, please consult a healthcare provider soon.',
  },
  {
    id: 'history',
    question: 'Do you have any of the following in your medical history? (Select all that apply)',
    type: 'multiple',
    options: [
      { value: 'none', label: 'None of these', risk: 0 },
      { value: 'hpv', label: 'Previous HPV infection', risk: 3 },
      { value: 'abnormal', label: 'Previous abnormal Pap test results', risk: 2 },
      { value: 'sti', label: 'History of sexually transmitted infections', risk: 2 },
      { value: 'immune', label: 'Weakened immune system (HIV, transplant, etc.)', risk: 3 },
      { value: 'family', label: 'Family history of cervical cancer', risk: 2 },
    ],
    reassurance: 'Your medical history helps us provide personalized recommendations. This information is kept private.',
  },
];

export function RiskTestPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(-1); // -1 for consent screen
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [consent, setConsent] = useState(false);

  const progress = currentStep === -1 ? 0 : ((currentStep + 1) / questions.length) * 100;

  const handleSingleAnswer = (questionId: string, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleMultipleAnswer = (questionId: string, value: string, checked: boolean) => {
    const current = (answers[questionId] as string[]) || [];
    
    if (value === 'none') {
      setAnswers({ ...answers, [questionId]: checked ? ['none'] : [] });
    } else {
      const filtered = current.filter(v => v !== 'none');
      const updated = checked
        ? [...filtered, value]
        : filtered.filter(v => v !== value);
      setAnswers({ ...answers, [questionId]: updated });
    }
  };

  const canProceed = () => {
    if (currentStep === -1) return consent;
    const question = questions[currentStep];
    const answer = answers[question.id];
    return answer && (Array.isArray(answer) ? answer.length > 0 : true);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate risk and navigate to results
      calculateRisk();
    }
  };

  const handleBack = () => {
    if (currentStep > -1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateRisk = () => {
    let totalRisk = 0;

    questions.forEach(question => {
      const answer = answers[question.id];
      
      if (question.type === 'single' && typeof answer === 'string') {
        const option = question.options.find(opt => opt.value === answer);
        if (option && option.risk !== undefined) {
          totalRisk += option.risk;
        }
      } else if (question.type === 'multiple' && Array.isArray(answer)) {
        answer.forEach(value => {
          const option = question.options.find(opt => opt.value === value);
          if (option && option.risk !== undefined) {
            totalRisk += option.risk;
          }
        });
      }
    });

    // Store results in localStorage and navigate
    localStorage.setItem('riskAssessment', JSON.stringify({ answers, totalRisk, date: new Date().toISOString() }));
    navigate('/results');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-pink-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-teal-200 mb-4">
            <Shield className="w-4 h-4 text-[var(--healthcare-teal)]" />
            <span className="text-sm">Confidential & Secure</span>
          </div>
          <h1 className="text-3xl sm:text-4xl mb-3">Cervical Cancer Risk Assessment</h1>
          <p className="text-gray-600">
            {currentStep === -1
              ? 'Please review and accept our privacy notice before starting'
              : `Question ${currentStep + 1} of ${questions.length}`}
          </p>
        </div>

        {/* Progress Bar */}
        {currentStep >= 0 && (
          <div className="mb-8">
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Content */}
        <AnimatePresence mode="wait">
          {currentStep === -1 ? (
            // Consent Screen
            <motion.div
              key="consent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 bg-white/80 backdrop-blur-sm">
                <h2 className="mb-4">Privacy & Consent</h2>
                
                <div className="space-y-4 mb-6 text-sm text-gray-700">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2">
                      <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Your Privacy Matters</p>
                        <p className="text-xs text-gray-600">
                          All information you provide is processed locally on your device and is not stored on our servers. 
                          Your responses are used only to calculate your risk score and provide personalized recommendations.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">This is NOT a Medical Diagnosis</p>
                        <p className="text-xs text-gray-600">
                          This risk assessment tool is for educational purposes only. It does not replace professional 
                          medical advice, diagnosis, or treatment. Always consult qualified healthcare providers for 
                          medical concerns.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-medium">How Your Data is Used:</p>
                    <ul className="space-y-1 text-xs pl-4">
                      <li>• Answers are processed locally in your browser</li>
                      <li>• No personally identifiable information is collected</li>
                      <li>• Results are stored only in your browser's local storage</li>
                      <li>• You can clear your data at any time</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <Checkbox
                    id="consent"
                    checked={consent}
                    onCheckedChange={(checked) => setConsent(checked as boolean)}
                  />
                  <Label htmlFor="consent" className="text-sm cursor-pointer">
                    I understand that this is not a diagnostic tool and that my data will be processed 
                    locally for educational purposes only. I consent to take the risk assessment.
                  </Label>
                </div>
              </Card>
            </motion.div>
          ) : (
            // Question Screen
            <motion.div
              key={`question-${currentStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 bg-white/80 backdrop-blur-sm">
                <h2 className="mb-6">{questions[currentStep].question}</h2>

                {questions[currentStep].type === 'single' ? (
                  <RadioGroup
                    value={(answers[questions[currentStep].id] as string) || ''}
                    onValueChange={(value) => handleSingleAnswer(questions[currentStep].id, value)}
                  >
                    <div className="space-y-3">
                      {questions[currentStep].options.map((option) => (
                        <div
                          key={option.value}
                          className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-200 hover:border-teal-300 hover:bg-teal-50/50 transition-all cursor-pointer"
                          onClick={() => handleSingleAnswer(questions[currentStep].id, option.value)}
                        >
                          <RadioGroupItem value={option.value} id={option.value} />
                          <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                            {option.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                ) : (
                  <div className="space-y-3">
                    {questions[currentStep].options.map((option) => {
                      const currentAnswers = (answers[questions[currentStep].id] as string[]) || [];
                      const isChecked = currentAnswers.includes(option.value);
                      
                      return (
                        <div
                          key={option.value}
                          className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                            isChecked
                              ? 'border-teal-400 bg-teal-50'
                              : 'border-gray-200 hover:border-teal-300 hover:bg-teal-50/50'
                          }`}
                          onClick={() => handleMultipleAnswer(questions[currentStep].id, option.value, !isChecked)}
                        >
                          <Checkbox
                            id={option.value}
                            checked={isChecked}
                            onCheckedChange={(checked) =>
                              handleMultipleAnswer(questions[currentStep].id, option.value, checked as boolean)
                            }
                          />
                          <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                            {option.label}
                          </Label>
                        </div>
                      );
                    })}
                  </div>
                )}

                {questions[currentStep].reassurance && (
                  <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{questions[currentStep].reassurance}</p>
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === -1}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>

          <Button
            onClick={() => {
              if (currentStep === -1) {
                setCurrentStep(0);
              } else {
                handleNext();
              }
            }}
            disabled={!canProceed()}
            className="bg-[var(--healthcare-teal)] hover:bg-[var(--healthcare-teal-dark)] gap-2"
          >
            {currentStep === questions.length - 1 ? 'View Results' : currentStep === -1 ? 'Start Assessment' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Help Text */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Need help? Call the National Cancer Helpline: <strong>1800-11-4477</strong>
          </p>
        </div>
      </div>
    </div>
  );
}