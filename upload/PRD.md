Project Name

Nova AI
A Modern AI Platform Similar to ChatGPT

Product Vision

Build a premium AI platform similar to ChatGPT with a modern Glassmorphism interface that supports AI conversations, conversation history, file uploads, image generation (future), multiple AI providers, and user authentication.

The architecture must be scalable, secure, and production-ready.

Tech Stack
Frontend
GLM 5.2
Next.js 15 (App Router)
React 19
TypeScript
Tailwind CSS
shadcn/ui
Framer Motion
Lucide Icons
Authentication

Clerk

Features

Login
Register
Google Login
GitHub Login
Email Verification
Forgot Password
Session Management
Protected Routes
User Profile
Backend

Next.js API Routes

or

Node.js + Express (Recommended if scaling)

Architecture

REST API

Future Ready

Database

Supabase PostgreSQL

Used for

Users
Chats
Messages
Attachments
AI Usage
Settings
Prompt Library
API Logs
Storage

Supabase Storage

Folders

avatars/

attachments/

generated-images/

documents/

exports/
AI Integration

Gemini API

Provider

Google Gemini

Models

Gemini 2.5 Flash
Gemini 2.5 Pro

Future Providers

OpenAI
Claude
DeepSeek
Grok
Mistral

The backend should use an abstraction layer so switching providers requires minimal changes.

Main Features
Authentication
Register
Login
Logout
Forgot Password
Verify Email
Google Login
GitHub Login
Account Settings
AI Chat

Main Page

Similar to ChatGPT

Includes

Chat input
Streaming response
Markdown
Code blocks
Copy button
Regenerate
Stop generating
Continue generating
Edit prompt
Delete message
Sidebar

Contains

New Chat
Search Chats
Chat History
Favorite Chats
Archived Chats
Deleted Chats
Conversation Management

User can

Rename chat
Delete chat
Pin chat
Archive chat
Share chat
Export chat
AI Message Features

Every message supports

Markdown
Syntax Highlighting
Tables
Lists
Images
Copy
Edit
Retry
Like
Dislike
File Upload

Supported Files

PDF

DOCX

TXT

CSV

Images

Store files inside Supabase Storage.

Attachments

User can attach

Images
PDF
Documents

Before sending to Gemini.

User Settings

Theme

Light
Dark
System

Language

Arabic
English

AI Settings

Default Model
Temperature
Max Tokens
Prompt Library

User can

Save Prompt
Edit Prompt
Delete Prompt
Favorite Prompt

Categories

Marketing
Coding
Writing
Design
Business
Search

Global Search

Search inside

Conversations
Messages
Prompt Library
Notifications

Toast Notifications

Success

Error

Warning

Info

Dashboard

Displays

Total Chats
Total Messages
Files Uploaded
Tokens Used
Last Activity
Admin Dashboard (Future)

Manage

Users

Chats

Storage

Usage

API

Analytics

Subscriptions

Database Schema
users
id

clerk_id

email

full_name

avatar

created_at
chats
id

user_id

title

model

created_at

updated_at
messages
id

chat_id

role

content

tokens

created_at
attachments
id

message_id

file_name

file_url

file_type

file_size
prompts
id

user_id

title

content

category

favorite
settings
id

user_id

theme

language

default_model
usage_logs
id

user_id

tokens

model

latency

created_at
API Endpoints

Authentication

POST /api/auth

Chat

POST /api/chat
GET /api/chat
DELETE /api/chat
PATCH /api/chat

Messages

POST /api/message
DELETE /api/message
PATCH /api/message

Files

POST /api/upload
DELETE /api/upload

Prompt Library

GET /api/prompts
POST /api/prompts
PATCH /api/prompts
DELETE /api/prompts

Settings

GET /api/settings
PATCH /api/settings
UI Pages
Public

Landing Page

Pricing

About

Privacy

Terms

Authentication

Login

Register

Forgot Password

Verify Email

App

Dashboard

Chat

Prompt Library

History

Settings

Profile

Billing

UI Style

Theme

Premium Glassmorphism

Colors

Primary

#6C63FF

Secondary

#8B5CF6

Accent

#00E5FF

Background

#09090B

Cards

Blur

Glass

Rounded XL

Animations

Framer Motion

Smooth transitions

ChatGPT-like typing animation

Security
Clerk Authentication
Route Protection
Rate Limiting
Input Validation
XSS Protection
SQL Injection Protection
CSRF Protection
Environment Variables
Secure API Keys (Gemini API key stored only on the server)
Performance
Streaming AI responses
Lazy Loading
Infinite Scroll
Virtualized Chat History
Image Optimization
Server Components
Edge Runtime (where appropriate)
Future Roadmap (Version 2)
AI Agents
Voice Conversation
Image Generation
Video Generation
AI Workflows
Team Workspaces
Shared Chats
Plugin System
MCP Server Integration
Model Context Protocol (MCP)
Multi-model Routing
Payment Integration (Stripe)
Subscription Plans
Token Usage Dashboard
Mobile App (React Native)