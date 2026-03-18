import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Video, FileText, Download, ExternalLink, Search, Filter } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const articles = [
  {
    title: 'Understanding Cervical Cancer: A Comprehensive Guide',
    category: 'Overview',
    type: 'article',
    description: 'Learn about cervical cancer, its causes, symptoms, and how it develops over time.',
    readTime: '8 min',
    language: ['English', 'Hindi', 'Tamil'],
  },
  {
    title: 'HPV and Cervical Cancer: What You Need to Know',
    category: 'Prevention',
    type: 'article',
    description: 'Understand the connection between HPV infection and cervical cancer, and how vaccination helps.',
    readTime: '6 min',
    language: ['English', 'Hindi'],
  },
  {
    title: 'Screening Tests Explained: Pap Smear and HPV Test',
    category: 'Screening',
    type: 'article',
    description: 'Detailed information about cervical cancer screening methods, what to expect, and when to get tested.',
    readTime: '10 min',
    language: ['English', 'Hindi', 'Tamil', 'Telugu'],
  },
  {
    title: 'Early Signs and Symptoms of Cervical Cancer',
    category: 'Awareness',
    type: 'article',
    description: 'Recognize the warning signs and when to consult a healthcare provider.',
    readTime: '5 min',
    language: ['English', 'Hindi', 'Bengali'],
  },
  {
    title: 'Treatment Options for Cervical Cancer',
    category: 'Treatment',
    type: 'article',
    description: 'Overview of available treatments including surgery, radiation, and chemotherapy.',
    readTime: '12 min',
    language: ['English', 'Hindi'],
  },
  {
    title: 'Living with Cervical Cancer: Support and Care',
    category: 'Support',
    type: 'article',
    description: 'Resources for patients, caregivers, and families dealing with cervical cancer.',
    readTime: '7 min',
    language: ['English', 'Hindi'],
  },
];

const videos = [
  {
    title: 'What is Cervical Cancer? (Animation)',
    category: 'Education',
    type: 'video',
    duration: '4:30',
    description: 'An animated explanation of cervical cancer development and prevention.',
    language: ['English', 'Hindi'],
  },
  {
    title: 'HPV Vaccination: Myths vs Facts',
    category: 'Prevention',
    type: 'video',
    duration: '6:15',
    description: 'Expert doctors debunk common myths about HPV vaccination.',
    language: ['English', 'Hindi', 'Tamil'],
  },
  {
    title: 'How to Prepare for a Pap Smear',
    category: 'Screening',
    type: 'video',
    duration: '3:45',
    description: 'Step-by-step guide on what to expect during cervical screening.',
    language: ['English', 'Hindi'],
  },
  {
    title: 'Survivor Stories: Journey to Recovery',
    category: 'Support',
    type: 'video',
    duration: '15:20',
    description: 'Inspiring stories from cervical cancer survivors across India.',
    language: ['English', 'Hindi', 'Tamil', 'Telugu'],
  },
];

const downloads = [
  {
    title: 'Cervical Cancer Prevention Guide',
    type: 'PDF',
    size: '2.4 MB',
    description: 'Complete guide covering prevention, screening, and early detection.',
    language: ['English', 'Hindi', 'Tamil', 'Telugu', 'Bengali'],
  },
  {
    title: 'Screening Checklist and Calendar',
    type: 'PDF',
    size: '850 KB',
    description: 'Printable checklist to track your screening schedule and appointments.',
    language: ['English', 'Hindi'],
  },
  {
    title: 'Questions to Ask Your Doctor',
    type: 'PDF',
    size: '420 KB',
    description: 'Helpful questions to discuss with your healthcare provider.',
    language: ['English', 'Hindi', 'Tamil'],
  },
  {
    title: 'Healthy Living Guide for Cancer Prevention',
    type: 'PDF',
    size: '1.8 MB',
    description: 'Nutrition, exercise, and lifestyle tips for reducing cancer risk.',
    language: ['English', 'Hindi'],
  },
];

const externalResources = [
  {
    name: 'World Health Organization - Cervical Cancer',
    url: 'https://www.who.int/health-topics/cervical-cancer',
    description: 'Global information and guidelines on cervical cancer prevention and control.',
  },
  {
    name: 'Ministry of Health & Family Welfare - Cancer Control',
    url: 'https://main.mohfw.gov.in',
    description: 'Government of India resources and national cancer control programs.',
  },
  {
    name: 'Indian Council of Medical Research (ICMR)',
    url: 'https://www.icmr.gov.in',
    description: 'Research and guidelines on cancer prevention and treatment in India.',
  },
  {
    name: 'National Cancer Grid',
    url: 'https://tmc.gov.in/ncg/',
    description: 'Network of cancer centers providing standardized care across India.',
  },
];

export function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Overview', 'Prevention', 'Screening', 'Treatment', 'Support'];

  const filterResources = (resources: any[]) => {
    return resources.filter((resource) => {
      const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  };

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
              <h1 className="text-3xl sm:text-4xl mb-4">Educational Resources</h1>
              <p className="text-gray-600">
                Access comprehensive information about cervical cancer prevention, screening, and treatment 
                in multiple languages.
              </p>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg h-48 lg:h-auto">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1770922809545-edc679cdf6d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZWR1Y2F0aW9uJTIwYm9va3N8ZW58MXx8fHwxNzcyODcxMjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Medical education and resources"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Search and Filter */}
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="articles" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="articles">Articles</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="downloads">Downloads</TabsTrigger>
            <TabsTrigger value="links">Links</TabsTrigger>
          </TabsList>

          {/* Articles */}
          <TabsContent value="articles">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filterResources(articles).map((article, index) => (
                <motion.div
                  key={article.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="p-6 h-full bg-white hover:shadow-lg transition-shadow flex flex-col">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 bg-teal-100 rounded-lg">
                        <BookOpen className="w-5 h-5 text-teal-600" />
                      </div>
                      <div className="flex-1">
                        <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-full">
                          {article.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-sm text-gray-600 mb-4 flex-1">{article.description}</p>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span>{article.readTime} read</span>
                      <span>{article.language.join(', ')}</span>
                    </div>

                    <Button className="w-full bg-[var(--healthcare-teal)] hover:bg-[var(--healthcare-teal-dark)]">
                      Read Article
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Videos */}
          <TabsContent value="videos">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filterResources(videos).map((video, index) => (
                <motion.div
                  key={video.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="p-3 bg-purple-100 rounded-lg">
                        <Video className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <span className="px-2 py-1 text-xs bg-teal-100 text-teal-700 rounded-full">
                          {video.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="mb-2">{video.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{video.description}</p>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span>Duration: {video.duration}</span>
                      <span>{video.language.join(', ')}</span>
                    </div>

                    <Button className="w-full bg-[var(--healthcare-lavender-dark)] hover:bg-[var(--healthcare-lavender)] text-white">
                      Watch Video
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Downloads */}
          <TabsContent value="downloads">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {downloads.map((download, index) => (
                <motion.div
                  key={download.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="p-3 bg-pink-100 rounded-lg">
                        <FileText className="w-6 h-6 text-pink-600" />
                      </div>
                      <div className="flex-1">
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                          {download.type} • {download.size}
                        </span>
                      </div>
                    </div>

                    <h3 className="mb-2">{download.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{download.description}</p>

                    <div className="text-xs text-gray-500 mb-4">
                      Available in: {download.language.join(', ')}
                    </div>

                    <Button className="w-full gap-2 bg-[var(--healthcare-coral-dark)] hover:bg-[var(--healthcare-coral)] text-white">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* External Links */}
          <TabsContent value="links">
            <div className="space-y-4">
              {externalResources.map((resource, index) => (
                <motion.div
                  key={resource.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="mb-2 flex items-center gap-2">
                          {resource.name}
                          <ExternalLink className="w-4 h-4 text-gray-400" />
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(resource.url, '_blank')}
                          className="gap-2"
                        >
                          Visit Website
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Language Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <Card className="p-6 bg-gradient-to-r from-purple-100 to-pink-100 border-purple-200">
            <h3 className="mb-3">Multilingual Resources</h3>
            <p className="text-sm text-gray-700 mb-4">
              We provide educational content in multiple Indian languages to ensure accessibility for all. 
              Available languages: English, Hindi, Tamil, Telugu, Bengali, Marathi, and more.
            </p>
            <div className="flex flex-wrap gap-2">
              {['English', 'हिंदी', 'தமிழ்', 'తెలుగు', 'বাংলা', 'मराठी'].map((lang) => (
                <span key={lang} className="px-3 py-1 bg-white rounded-full text-sm">
                  {lang}
                </span>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}