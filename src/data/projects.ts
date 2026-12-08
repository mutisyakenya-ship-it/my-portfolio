
import type { Project } from '../types/projects'

export const projects: Project[] = [
  {
    id: 'travelgen-ai',
    title: 'TravelGen AI',
    description:
      'An AI-powered itinerary generator designed to help users plan personalized trips around Kenya.',
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase', 'Gemini API'],
    liveUrl: 'https://travelgen-ai-ochre.vercel.app/',
    sourceUrl: 'https://github.com/mutisyakenya-ship-it',
    featured: true,
  },
  {
    id: 'fundflow-dao',
    title: 'FundFlow DAO',
    description:
      'A web application concept for managing investment activities, built with a React frontend and an Express backend.',
    technologies: ['React', 'Vite', 'Express', 'Prisma', 'JWT','Mongo db'],
    sourceUrl: 'https://github.com/mutisyakenya-ship-it',
    featured: true,
  },
  {
    id: 'fastapi-mcp',
    title: 'FastAPI + MCP',
    description:
      'A Python backend project exploring API development, request validation, pagination and Model Context Protocol integration.',
    technologies: ['Python', 'FastAPI', 'Pydantic', 'MCP'],
    featured: true,
  },
]
