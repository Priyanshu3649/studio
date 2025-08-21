
'use client';

import { useEffect, useRef } from 'react';
import { AppShell } from '@/components/app-shell';
import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import mermaid from 'mermaid';

const mermaidChart = `
graph TD
    subgraph "User Client (Browser)"
        A[User]
    end

    subgraph "FocusFlow Application (Next.js)"
        B[Next.js Frontend]
        C[Next.js Server Logic]
        D[Genkit AI Flows]
    end

    subgraph "Backend Services"
        E[Google AI Platform <br/>(Gemini & Veo)]
        F[Firebase Services <br/>(Auth, Firestore, etc.)]
    end

    A -- Interacts with --> B

    B -- Calls Server Actions --> C
    B -- Renders UI Components & Pages --> A

    C -- Invokes --> D
    C -- Interfaces with --> F

    D -- Makes API Calls to --> E

    F -- Provides User Data --> C
    E -- Returns AI Models' Output --> D

    subgraph "Frontend Components & Pages"
        direction LR
        B1[Dashboard]
        B2[Focus Session Page]
        B3[Onboarding & Assessment]
        B4[AI Mentor Page]
        B5[Other UI Components]
    end

    subgraph "Genkit AI Flow Examples"
        direction LR
        D1[generateAiVideo]
        D2[detectUserAttention]
        D3[determineLearningStyle]
        D4[calculateAiFocusScore]
        D5[...]
    end

    B --- B1 & B2 & B3 & B4 & B5
    D --- D1 & D2 & D3 & D4 & D5
`;

export default function ArchitecturePage() {
    const mermaidRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        mermaid.initialize({
            startOnLoad: false, // We will call run manually
            theme: 'base',
            themeVariables: {
                background: '#ffffff',
                primaryColor: '#f0f0f0',
                primaryTextColor: '#333',
                primaryBorderColor: '#ccc',
                lineColor: '#666',
                textColor: '#333',
                fontSize: '14px',
            },
        });
        if (mermaidRef.current) {
            mermaid.run({
                nodes: [mermaidRef.current]
            });
        }
    }, []);

  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-6">
        <Header />
        <main className="grid flex-1 items-start gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Application Architecture</CardTitle>
              <CardDescription>
                This diagram outlines the high-level architecture and workflow of the FocusFlow application.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <div ref={mermaidRef} className="mermaid w-full flex justify-center">
                    {mermaidChart}
                </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </AppShell>
  );
}
