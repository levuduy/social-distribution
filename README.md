# 🚀 Social Distribution System

An AI-assisted content distribution platform that automates publishing content across multiple social media platforms.

Designed to reduce manual publishing efforts and improve content distribution efficiency through workflow automation.

---

## 📌 Overview

Social Distribution System is a Node.js application that monitors newly published content and automatically distributes it to multiple social media channels.

The project is designed with scalability in mind using Redis queues, Docker containers, and modular service architecture.

This project demonstrates my experience in:

- AI-assisted workflow automation
- Backend development
- API integration
- Docker deployment
- Queue processing
- Social media automation

---

## ✨ Features

- 🔄 Auto detect newly published articles
- 📤 Multi-platform content distribution
- ⏰ Scheduled publishing
- 🔁 Queue-based processing using Redis
- 🐳 Docker deployment
- 📊 Logging system
- ⚙️ Environment configuration
- 📦 Modular architecture
- 🔌 REST API integration

---

## 🛠 Tech Stack

### Backend

- Node.js
- Express.js

### Queue

- BullMQ
- Redis

### Deployment

- Docker
- Docker Compose

### Version Control

- Git
- GitHub

### AI

- ChatGPT
- Prompt Engineering

---

## 🏗 System Architecture

```
                New Article
                     │
                     ▼
            Distribution Service
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
      Redis Queue          Scheduler
         │
         ▼
    Worker Processes
         │
         ▼
 Social Media Platforms
```

---

## 📁 Project Structure

```
social-distribution/
│
├── src/
│   ├── services/
│   ├── workers/
│   ├── jobs/
│   ├── routes/
│   ├── config/
│   └── utils/
│
├── docker/
├── logs/
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

---

## ⚙️ Installation

Clone repository

```bash
git clone https://github.com/levuduy/social-distribution.git
```

Install dependencies

```bash
npm install
```

Configure environment

```bash
cp .env.example .env
```

Run with Docker

```bash
docker compose up -d
```

or

```bash
npm start
```

---

## 🔧 Environment Variables

Example

```env
PORT=3000

REDIS_HOST=redis

REDIS_PORT=6379

NODE_ENV=development
```

---

## 🔄 Workflow

```
Check New Content
        │
        ▼
Create Queue Job
        │
        ▼
Redis Queue
        │
        ▼
Worker
        │
        ▼
Publish Content
        │
        ▼
Log Result
```

---

## 💡 AI Integration

Artificial Intelligence is used to improve content distribution workflow.

Examples include:

- Generate social captions
- Rewrite post content
- Create hashtags
- Improve post engagement
- Generate SEO-friendly summaries
- Assist development using ChatGPT

---

## 📊 Future Improvements

- AI-generated captions
- AI hashtag recommendation
- AI scheduling optimization
- Dashboard analytics
- Telegram integration
- Reddit integration
- LinkedIn integration
- Facebook integration
- Twitter (X) integration

---

## 📚 Skills Demonstrated

- Node.js

- Docker

- Redis

- BullMQ

- REST API

- Workflow Automation

- AI-assisted Development

- Prompt Engineering

- Git

- GitHub

---

## 👨‍💻 Author

**Le Vu Duy**

Technical SEO | AI Marketing | WordPress Developer

GitHub

https://github.com/levuduy

Email

duyle6480@gmail.com

---

## ⭐ Portfolio

This repository is part of my AI & Automation Portfolio.

It showcases how Artificial Intelligence, automation, and backend engineering can work together to streamline digital marketing workflows and content distribution.
