# AI-First CRM – Healthcare Professional (HCP) Module

## Project Overview

AI-First CRM is an intelligent Customer Relationship Management system designed for Pharmaceutical Sales Representatives.

The application allows users to log Healthcare Professional (HCP) interactions using either a structured form or an AI-powered conversational interface.

The project integrates LangGraph and Groq LLM to automatically generate meeting summaries and recommend the next best actions.

---

# Features

- HCP Management
- Log Interaction
- Edit Interaction
- Delete Interaction
- AI Generated Summary
- Conversational AI Interface
- Dashboard
- Material Recommendation
- Sample Recommendation
- Follow-up Recommendation
- LangGraph AI Workflow
- Groq LLM Integration

---

# Tech Stack

## Frontend

- React.js
- Redux
- Axios
- CSS
- React Icons

## Backend

- FastAPI
- SQLAlchemy
- Pydantic
- LangGraph
- LangChain
- Groq API

## Database

- MySQL

---

# AI Workflow

The AI workflow is built using LangGraph.

The agent uses the following tools:

1. HCP Tool
2. Interaction Tool
3. Material Recommendation Tool
4. Sample Recommendation Tool
5. Follow-up Recommendation Tool

The workflow performs:

- Doctor Information Retrieval
- Material Recommendation
- Sample Recommendation
- Follow-up Recommendation
- AI Summary Generation

---

# Project Structure

```
AI-First-CRM
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── app
│   ├── requirements.txt
│   └── main.py
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/AI-First-CRM.git
```

---

## Backend

```bash
cd backend
```

Install packages

```bash
pip install -r requirements.txt
```

Run backend

```bash
uvicorn app.main:app --reload
```

---

## Frontend

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run frontend

```bash
npm run dev
```

---

# API

- HCP API
- Interaction API
- AI Summary API
- Dashboard API
- Follow-up API

---

# AI Models

- LangGraph
- Groq LLM
- Llama-3.3-70B-Versatile

---

# Database

MySQL

---

# Assignment Requirements Completed

- React Frontend
- FastAPI Backend
- MySQL Database
- LangGraph Integration
- Groq LLM Integration
- Conversational Chat Interface
- Structured Form Interface
- Dashboard
- CRUD Operations
- Five AI Tools

---

# Author

Santhiya
