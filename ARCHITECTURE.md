
# FocusFlow Application Architecture

This diagram outlines the high-level architecture and workflow of the FocusFlow application, showing how users interact with the frontend, how the frontend communicates with the backend services, and how the AI functionalities are integrated.

```mermaid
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
```

## Workflow Breakdown

1.  **User Interaction**: The user interacts with the **Next.js Frontend**, which is built using React and ShadCN UI components. This includes pages like the Dashboard, Login, Onboarding, and the immersive Focus Session page.

2.  **Client to Server Communication**: When a user action requires backend logic (e.g., generating a study plan, analyzing notes, starting a focus session), the frontend calls a **Server Action**.

3.  **Server-Side Logic**: The **Next.js Server Logic** handles these requests.
    *   For tasks involving user data (like authentication or saving profile information in the future), it communicates directly with **Firebase Services**.
    *   For any AI-related task, it invokes the appropriate **Genkit AI Flow**.

4.  **AI Processing (Genkit)**: The **Genkit AI Flows** are the core of the application's intelligence.
    *   Each flow is a specialized function designed for a specific task (e.g., `generateAiVideo`, `detectUserAttention`).
    *   These flows make API calls to the **Google AI Platform**, sending prompts or data to models like Gemini (for text and analysis) and Veo (for video generation).

5.  **Response Flow**:
    *   The **Google AI Platform** processes the request and returns the result (e.g., a generated video data URI, a focus score, a text-based analysis).
    *   The result is passed back through the Genkit flow to the Next.js server logic.
    *   The server logic then sends the final data back to the Next.js frontend, which updates the UI to display the new information to the user (e.g., showing the generated video, displaying the attention feedback).

This architecture effectively separates concerns, keeping the UI fast and responsive while handling complex, long-running AI tasks on the server.
