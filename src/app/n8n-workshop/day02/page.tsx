"use client";

import { useState } from 'react';
import { Menu, RefreshCw, MoveHorizontal as MoreHorizontal, Download, Settings, Clock, Users, CircleCheck as CheckCircle } from 'lucide-react';
// import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function WorkshopDay02Page() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">02</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">N8N WorkShop - Day 02</h2>
            </div>

            {/* Workshop Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white shadow-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-purple-500" />
                    Advanced Node Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Manual Workflow Execution</h4>
                        <p className="text-sm text-gray-600">Trigger workflows manually using Execute Workflow for testing and batch processing</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Reading Data from Google Sheets</h4>
                        <p className="text-sm text-gray-600">Fetch multiple rows dynamically and use them inside your automation pipeline</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Multi-Model AI Handling</h4>
                        <p className="text-sm text-gray-600">Use fallback models like OpenRouter and Google Gemini for reliable AI responses</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Structured Output Parsing</h4>
                        <p className="text-sm text-gray-600">Convert AI responses into structured formats using Output Parser</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Email Automation</h4>
                        <p className="text-sm text-gray-600">Send automated emails using Gmail integration based on AI-generated content</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">Updating Data in Google Sheets</h4>
                        <p className="text-sm text-gray-600">Write back processed data to Google Sheets after completing automation</p>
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
                        <h4 className="font-semibold text-gray-800">Recap + Workflow Overview</h4>
                        <p className="text-sm text-gray-600">Quick revision of Day 01 and introduction to advanced workflow</p>
                      </div>
                      <div className="text-sm text-blue-600">30 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border">
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">10:00</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">Google Sheets Data Handling</h4>
                        <p className="text-sm text-gray-600">Reading multiple rows and preparing input for AI processing</p>
                      </div>
                      <div className="text-sm text-green-600">45 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg border">
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">10:45</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">AI Processing + Output Parsing</h4>
                        <p className="text-sm text-gray-600">Generating structured responses using AI models</p>
                      </div>
                      <div className="text-sm text-purple-600">45 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg border">
                      <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">11:30</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">Email Automation + Sheet Update</h4>
                        <p className="text-sm text-gray-600">Sending emails and updating processed records in Google Sheets</p>
                      </div>
                      <div className="text-sm text-orange-600">60 min</div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-cyan-50 rounded-lg border">
                      <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">12:30</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">Workflow completed</h4>
                      </div>
                    </div>

                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Key Topics */}
            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle>Key Topics Covered</CardTitle>
              </CardHeader>
              {/* Day 02 Workflow Breakdown */}
                <Card className="bg-white shadow-sm border-0">
                  <CardHeader>
                    <CardTitle>Day 02 Workflow Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">

                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <h4 className="font-semibold text-gray-800 mb-2">Step 1: Manual Trigger</h4>
                        <p className="text-sm text-gray-600">
                          Workflow starts manually using "Execute Workflow" for batch processing scenarios.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <h4 className="font-semibold text-gray-800 mb-2">Step 2: Fetch Data from Google Sheets</h4>
                        <p className="text-sm text-gray-600">
                          All rows are fetched and passed into the workflow for processing.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <h4 className="font-semibold text-gray-800 mb-2">Step 3: AI Processing</h4>
                        <p className="text-sm text-gray-600">
                          AI Agent processes each row using Gemini or fallback OpenRouter model.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <h4 className="font-semibold text-gray-800 mb-2">Step 4: Structured Output Parser</h4>
                        <p className="text-sm text-gray-600">
                          AI output is converted into structured JSON format for consistent usage.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <h4 className="font-semibold text-gray-800 mb-2">Step 5: Send Email</h4>
                        <p className="text-sm text-gray-600">
                          Gmail node sends automated emails based on processed AI data.
                        </p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg border">
                        <h4 className="font-semibold text-gray-800 mb-2">Step 6: Update Google Sheets</h4>
                        <p className="text-sm text-gray-600">
                          Final processed results are written back into the sheet.
                        </p>
                      </div>

                    </div>
                  </CardContent>
                </Card>
            </Card>

            {/* Practical Exercises */}
              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-0">
                <CardHeader>
                  <CardTitle>Workflow Flow</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-700 font-medium text-center">
                    Manual Trigger → Google Sheets → AI Agent → Output Parser → Gmail → Update Sheet
                  </div>
                  <div className="flex items-center justify-center mt-4">
                    <Image
                      src="/images/day2.png"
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