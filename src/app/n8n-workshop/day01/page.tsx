"use client";

import { useState } from 'react';
import { Menu, RefreshCw, MoveHorizontal as MoreHorizontal, Download, Play, Clock, Users, CircleCheck as CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function WorkshopDay01Page() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">01</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">N8N WorkShop - Day 01</h2>
            </div>

            {/* Workshop Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white shadow-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="w-5 h-5 text-blue-500" />
                    Introduction to N8N
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Understanding Event-Based Workflows</h4>
                        <p className="text-sm text-gray-600">Learn how workflows trigger automatically when a chat message is received in n8n</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">AI Agent Architecture</h4>
                        <p className="text-sm text-gray-600">Understand how the AI Agent processes user input, makes decisions, and generates responses</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Google Gemini Integration</h4>
                        <p className="text-sm text-gray-600">Connect and use Google Gemini as the AI model for intelligent response generation</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Memory Handling</h4>
                        <p className="text-sm text-gray-600">Use Simple Memory to maintain conversation context across multiple messages</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Google Sheets Integration</h4>
                        <p className="text-sm text-gray-600">Fetch and use real-time data from Google Sheets inside your workflow</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Building AI-Powered Automation</h4>
                        <p className="text-sm text-gray-600">Create a complete chatbot workflow combining AI, memory, and external data sources</p>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Learning Objectives
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">

                    <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border">
                      <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">9:30</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">N8N Installation & Setup</h4>
                        <p className="text-sm text-gray-600">
                          Learn how to install N8N on your local machine and configure the basic settings
                        </p>
                      </div>
                      <div className="text-sm text-blue-600">30 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border">
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">10:00</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">Understanding the Interface</h4>
                        <p className="text-sm text-gray-600">
                          Navigate the N8N editor, understand nodes, connections, and the workflow canvas
                        </p>
                      </div>
                      <div className="text-sm text-green-600">45 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg border">
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">10:45</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">Your First Workflow</h4>
                        <p className="text-sm text-gray-600">
                          Create a simple automation workflow from start to finish
                        </p>
                      </div>
                      <div className="text-sm text-purple-600">45 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg border">
                      <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">11:30</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">Basic Node Types</h4>
                        <p className="text-sm text-gray-600">
                          Understand trigger nodes, regular nodes, and how data flows between them
                        </p>
                      </div>
                      <div className="text-sm text-orange-600">60 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg border">
                      <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">12:30</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">Testing & Debugging</h4>
                        <p className="text-sm text-gray-600">
                          Learn how to test workflows and debug common issues
                        </p>
                      </div>
                      <div className="text-sm text-cyan-600">30 min</div>
                    </div>

                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Workflow Breakdown */}
              <Card className="bg-white shadow-sm border-0">
                <CardHeader>
                  <CardTitle>Day 01 Workflow Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">

                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h4 className="font-semibold text-gray-800 mb-2">Step 1: Chat Trigger</h4>
                      <p className="text-sm text-gray-600">
                        Workflow starts when a user sends a message. This acts as the entry point of automation.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h4 className="font-semibold text-gray-800 mb-2">Step 2: AI Agent Processing</h4>
                      <p className="text-sm text-gray-600">
                        AI Agent receives the input and decides whether to respond directly or use external tools like Google Sheets.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h4 className="font-semibold text-gray-800 mb-2">Step 3: Google Sheets Data Fetch</h4>
                      <p className="text-sm text-gray-600">
                        If required, the AI fetches real-time data from Google Sheets to enhance the response.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h4 className="font-semibold text-gray-800 mb-2">Step 4: Memory Context</h4>
                      <p className="text-sm text-gray-600">
                        Previous conversations are stored and reused to maintain context across multiple interactions.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h4 className="font-semibold text-gray-800 mb-2">Step 5: Final AI Response</h4>
                      <p className="text-sm text-gray-600">
                        Google Gemini processes everything and generates a final intelligent response for the user.
                      </p>
                    </div>

                  </div>
                </CardContent>
              </Card>

            <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-0">
            <CardHeader>
              <CardTitle>Workflow Flow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-700 font-medium text-center">
                Chat Input → AI Agent → Google Sheets → Memory → AI Response
              </div>
              <div className='flex items-center justify-center mt-4'>
                <Image
                  src="/images/day1.png"
                  alt="day1"
                  width={1080}
                  height={720}
                  className="rounded-2xl"
                />
              </div>
            </CardContent>
          </Card>
          </div>
        </main>
    </div>
  );
}