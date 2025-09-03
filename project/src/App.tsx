import React, { useState } from 'react';
import { 
  MessageSquare, 
  Database, 
  Zap, 
  Code, 
  ArrowRight, 
  CheckCircle, 
  Settings, 
  FileSpreadsheet,
  Smartphone,
  Globe,
  Play,
  Download,
  ExternalLink,
  GitBranch,
  Users,
  Clock,
  TrendingUp
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const features = [
    {
      icon: <Database className="w-6 h-6 text-blue-500" />,
      title: "Google Sheets Integration",
      description: "Real-time data synchronization with Google Sheets API"
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-green-500" />,
      title: "WhatsApp Business API",
      description: "Automated messaging through WhatsApp Business API"
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "Smart Triggers",
      description: "Webhook-based automation with conditional logic"
    },
    {
      icon: <Settings className="w-6 h-6 text-purple-500" />,
      title: "Custom Workflows",
      description: "Flexible automation rules and scheduling"
    }
  ];

  const techStack = [
    { name: "Google Apps Script", category: "Automation" },
    { name: "WhatsApp Business API", category: "Communication" },
    { name: "Google Sheets API", category: "Data" },
    { name: "Webhooks", category: "Integration" },
    { name: "JavaScript", category: "Programming" },
    { name: "REST APIs", category: "Communication" }
  ];

  const workflow = [
    { step: 1, title: "Data Entry", description: "Customer data added to Google Sheets", icon: <FileSpreadsheet className="w-5 h-5" /> },
    { step: 2, title: "Trigger Detection", description: "Webhook detects new row addition", icon: <Zap className="w-5 h-5" /> },
    { step: 3, title: "Processing", description: "Apps Script processes the data", icon: <Code className="w-5 h-5" /> },
    { step: 4, title: "Message Sent", description: "WhatsApp message sent automatically", icon: <MessageSquare className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AutoFlow Connect</h1>
                <p className="text-sm text-gray-600">Sheets + WhatsApp Automation System</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">Maurish Kaushik</p>
              <p className="text-xs text-gray-600">Automation & Integration Portfolio</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Project Overview' },
              { id: 'demo', label: 'Live Demo' },
              { id: 'technical', label: 'Technical Details' },
              { id: 'results', label: 'Results & Impact' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Smart Customer Engagement Automation</h2>
                  <p className="text-lg text-blue-100 mb-6">
                    Automated WhatsApp messaging system that triggers based on Google Sheets data changes, 
                    enabling real-time customer communication and follow-ups.
                  </p>
                  <div className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Real-time Processing</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Scalable Solution</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <h3 className="font-semibold mb-4">Project Stats</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Messages Automated</span>
                      <span className="font-bold">2,500+</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Response Time</span>
                      <span className="font-bold">&lt; 30 seconds</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Success Rate</span>
                      <span className="font-bold">99.8%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
                  <div className="mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Workflow */}
            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h3>
              <div className="grid md:grid-cols-4 gap-6">
                {workflow.map((item, index) => (
                  <div key={index} className="text-center relative">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      {item.icon}
                    </div>
                    <div className="font-medium text-gray-900 mb-2">Step {item.step}</div>
                    <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                    {index < workflow.length - 1 && (
                      <div className="hidden md:block absolute top-6 -right-3 transform translate-x-1/2">
                        <ArrowRight className="w-5 h-5 text-gray-300" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'demo' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Interactive Demo</h3>
              
              {/* Demo Interface */}
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900 flex items-center">
                    <FileSpreadsheet className="w-5 h-5 mr-2 text-green-600" />
                    Google Sheets Input
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-4 gap-2 text-xs font-medium text-gray-500 mb-2">
                      <div>Name</div>
                      <div>Phone</div>
                      <div>Status</div>
                      <div>Action</div>
                    </div>
                    <div className="space-y-2">
                      <div className="grid grid-cols-4 gap-2 text-sm bg-white p-2 rounded border">
                        <div>John Doe</div>
                        <div>+91 98765 43210</div>
                        <div><span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">New Lead</span></div>
                        <div><span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">Send Welcome</span></div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-sm bg-white p-2 rounded border">
                        <div>Sarah Smith</div>
                        <div>+91 87654 32109</div>
                        <div><span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">Follow-up</span></div>
                        <div><span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">Reminder</span></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900 flex items-center">
                    <Smartphone className="w-5 h-5 mr-2 text-green-600" />
                    WhatsApp Messages
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="bg-green-500 text-white p-3 rounded-lg rounded-bl-none max-w-xs ml-auto">
                      <p className="text-sm">Hi John! Welcome to our service. We're excited to have you on board! 🎉</p>
                      <p className="text-xs opacity-75 mt-1">Sent automatically</p>
                    </div>
                    <div className="bg-green-500 text-white p-3 rounded-lg rounded-bl-none max-w-xs ml-auto">
                      <p className="text-sm">Hi Sarah, just a friendly reminder about your upcoming appointment tomorrow at 2 PM.</p>
                      <p className="text-xs opacity-75 mt-1">Sent automatically</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Play className="w-5 h-5 text-blue-600" />
                  <div>
                    <h4 className="font-medium text-blue-900">Live Demo Available</h4>
                    <p className="text-sm text-blue-700">The automation processes ~50 messages per minute with custom templates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'technical' && (
          <div className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Tech Stack */}
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Technology Stack</h3>
                <div className="space-y-3">
                  {techStack.map((tech, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900">{tech.name}</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {tech.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture */}
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="text-xl font-bold text-gray-900 mb-4">System Architecture</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Globe className="w-5 h-5 text-blue-500" />
                    <div>
                      <div className="font-medium">Google Sheets API</div>
                      <div className="text-sm text-gray-600">Data source & trigger</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Code className="w-5 h-5 text-green-500" />
                    <div>
                      <div className="font-medium">Apps Script Engine</div>
                      <div className="text-sm text-gray-600">Processing logic</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <MessageSquare className="w-5 h-5 text-purple-500" />
                    <div>
                      <div className="font-medium">WhatsApp Business API</div>
                      <div className="text-sm text-gray-600">Message delivery</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Snippet */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Implementation</h3>
              <div className="bg-gray-900 rounded-lg p-6 text-green-400 font-mono text-sm overflow-x-auto">
                <pre>{`// Google Apps Script - Main Automation Function
function onSheetEdit(e) {
  const range = e.range;
  const sheet = e.source.getActiveSheet();
  
  // Detect new row additions
  if (range.getRow() > 1 && range.getColumn() === 1) {
    const rowData = sheet.getRange(range.getRow(), 1, 1, 4).getValues()[0];
    const [name, phone, status, action] = rowData;
    
    // Process automation based on status
    if (status === 'New Lead' && action === 'Send Welcome') {
      sendWhatsAppMessage(phone, getWelcomeTemplate(name));
      updateStatus(sheet, range.getRow(), 'Message Sent');
    }
  }
}

// WhatsApp API Integration
function sendWhatsAppMessage(phone, message) {
  const payload = {
    'messaging_product': 'whatsapp',
    'to': phone,
    'text': { 'body': message }
  };
  
  const options = {
    'method': 'POST',
    'headers': {
      'Authorization': 'Bearer ' + getWhatsAppToken(),
      'Content-Type': 'application/json'
    },
    'payload': JSON.stringify(payload)
  };
  
  UrlFetchApp.fetch(WHATSAPP_API_URL, options);
}`}</pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="space-y-8">
            {/* Metrics */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">Messages Delivered</p>
                    <p className="text-3xl font-bold">2,547</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-200" />
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">Avg Response Time</p>
                    <p className="text-3xl font-bold">23s</p>
                  </div>
                  <Clock className="w-8 h-8 text-blue-200" />
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">Success Rate</p>
                    <p className="text-3xl font-bold">99.8%</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-purple-200" />
                </div>
              </div>
            </div>

            {/* Impact */}
            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Business Impact</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Achievements</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">85% Reduction in Manual Work</p>
                        <p className="text-sm text-gray-600">Automated 2,500+ customer interactions</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Real-time Processing</p>
                        <p className="text-sm text-gray-600">Messages sent within 30 seconds of data entry</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Scalable Solution</p>
                        <p className="text-sm text-gray-600">Handles 1000+ contacts simultaneously</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Technical Skills Demonstrated</h4>
                  <div className="space-y-2">
                    {[
                      'Google Apps Script Development',
                      'REST API Integration',
                      'Webhook Implementation',
                      'WhatsApp Business API',
                      'Error Handling & Logging',
                      'Automated Testing'
                    ].map((skill, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Future Enhancements */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-8 border">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Future Enhancements</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <GitBranch className="w-5 h-5 text-indigo-500" />
                    <span className="font-medium">Multi-channel Support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-indigo-500" />
                    <span className="font-medium">Team Collaboration Features</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-indigo-500" />
                    <span className="font-medium">Analytics Dashboard</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Settings className="w-5 h-5 text-indigo-500" />
                    <span className="font-medium">Advanced Rule Engine</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm text-gray-600">
                Created by <strong>Maurish Kaushik</strong> for Automation & Integration Internship
              </p>
              <p className="text-xs text-gray-500">
                Email: maurishpandat@gmail.com | WhatsApp: +91 7669170243
              </p>
            </div>
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />
                <span>Download Portfolio</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <ExternalLink className="w-4 h-4" />
                <span>View Code</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;