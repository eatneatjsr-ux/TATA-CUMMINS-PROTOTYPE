import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (err) {
      console.warn('[SAFETY360] Note: Gemini client init notice:', err);
    }
  }
  return aiClient;
}

// Resilient multi-model execution with automatic fallback
async function generateWithFallback(
  ai: GoogleGenAI,
  options: {
    contents: string | any;
    systemInstruction?: string;
    responseMimeType?: string;
    temperature?: number;
  }
): Promise<{ text: string | undefined; modelUsed: string }> {
  const modelsToTry = ['gemini-3.7-flash', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];
  let lastError: any = null;

  for (const model of modelsToTry) {
    try {
      const config: any = {};
      if (options.systemInstruction) config.systemInstruction = options.systemInstruction;
      if (options.responseMimeType) config.responseMimeType = options.responseMimeType;
      if (options.temperature !== undefined) config.temperature = options.temperature;

      const response = await ai.models.generateContent({
        model,
        contents: options.contents,
        config: Object.keys(config).length > 0 ? config : undefined,
      });

      if (response && response.text) {
        return { text: response.text, modelUsed: model };
      }
    } catch (err: any) {
      lastError = err;
      const isTransient =
        err?.status === 'UNAVAILABLE' ||
        err?.code === 503 ||
        err?.status === 503 ||
        err?.code === 429 ||
        err?.status === 'RESOURCE_EXHAUSTED' ||
        err?.message?.includes('high demand') ||
        err?.message?.includes('Overloaded');

      if (isTransient) {
        console.warn(`[SAFETY360 AI] Model ${model} is experiencing high demand (503/429). Attempting fallback model...`);
      } else {
        console.warn(`[SAFETY360 AI] Model ${model} returned: ${err?.message || 'Error'}. Trying next model...`);
      }
    }
  }

  throw lastError || new Error('All AI models unavailable');
}

// Domain-specific intelligent deterministic fallback for hazard triage
function buildDeterministicHazardAnalysis(rawDescription: string) {
  const text = (rawDescription || '').toLowerCase();

  let category = 'Machine Safety';
  let riskLevel = 'HIGH';
  let potentialHazard = 'Mechanical or Operational Work Hazard';
  let consequence = 'Musculoskeletal strain, mechanical contact, or operational downtime.';
  let immediateControls = [
    'Barricade and isolate the immediate risk area with high-visibility warning signs',
    'Notify the line supervisor and on-duty area safety officer immediately',
    'Verify zero-energy state or implement temporary physical containment',
  ];
  let hira = 'Perform 5x5 HIRA assessment with cross-functional safety team.';
  let training = ['General Machine Guarding (TRN-101)', 'Visual Safety Inspection (TRN-104)'];
  let hierarchy = 'Engineering Control: Install captive interlocked barrier or permanent physical guard.';

  if (text.includes('oil') || text.includes('water') || text.includes('slip') || text.includes('leak') || text.includes('fluid') || text.includes('puddle')) {
    category = 'Slip / Trip / Fall';
    riskLevel = 'MEDIUM';
    potentialHazard = 'Liquid Leakage / Slip and Fall Hazard';
    consequence = 'Loss of traction leading to slip, contusion, ligament injury, or impact.';
    immediateControls = [
      'Deploy absorbent pads/booms around the liquid perimeter immediately',
      'Place high-visibility "Wet Surface / Slip Hazard" stanchions',
      'Identify leak origin (fitting, seal, hose) and request urgent maintenance',
    ];
    hira = 'HIRA 3x3: Evaluate drainage paths, bunding capacity, and seal replacement intervals.';
    training = ['Spill Response & Containment (TRN-107)', 'Housekeeping & 5S Safety'];
    hierarchy = 'Elimination / Engineering: Replace leaking seal and install dedicated catch basin.';
  } else if (text.includes('forklift') || text.includes('pedestrian') || text.includes('vehicle') || text.includes('traffic') || text.includes('truck')) {
    category = 'Vehicle / Forklift';
    riskLevel = 'CRITICAL';
    potentialHazard = 'Vehicle-Pedestrian Intersection & Impact Risk';
    consequence = 'Severe crushing injury, collision with structural column, or product spill.';
    immediateControls = [
      'Enforce mandatory high-visibility vest compliance in transit zone',
      'Verify forklift horn and blue spot light operability before transit',
      'Stop simultaneous pedestrian transit until traffic spotter is present',
    ];
    hira = 'HIRA 5x5 High Severity: Review site traffic management plan and segregated walkways.';
    training = ['Mobile Equipment & Pedestrian Segregation (TRN-201)', 'Forklift Operator Refresher'];
    hierarchy = 'Engineering Control: Install heavy-duty steel guardrails and automated optical safety gates.';
  } else if (text.includes('guard') || text.includes('nip') || text.includes('crush') || text.includes('pinch') || text.includes('conveyor') || text.includes('rotate')) {
    category = 'Machine Safety';
    riskLevel = 'HIGH';
    potentialHazard = 'Exposed Moving Parts / Mechanical In-Running Nip Point';
    consequence = 'Entanglement of clothing or limbs, severe laceration, or pinch injury.';
    immediateControls = [
      'Halt line if guard is completely dislodged and apply safety tag',
      'Erect temporary physical shielding restricting hand access',
      'Alert maintenance lead for urgent guard re-installation and interlock verification',
    ];
    hira = 'HIRA ISO 12100: Re-evaluate reach distances and captive key interlock reliability.';
    training = ['Zero Access Machine Guarding (TRN-101)', 'LOTO Isolation Procedures (TRN-102)'];
    hierarchy = 'Engineering Control: Install Category 4 interlocked guard with monitored switch.';
  } else if (text.includes('wire') || text.includes('electric') || text.includes('cable') || text.includes('shock') || text.includes('conduit') || text.includes('panel')) {
    category = 'Electrical';
    riskLevel = 'HIGH';
    potentialHazard = 'Damaged Insulation / Electrical Shock & Arc Risk';
    consequence = 'Electric shock, thermal burn, or electrical short causing fire ignition.';
    immediateControls = [
      'De-energize the affected circuit via upstream breaker if safe to do so',
      'Cordon off electrical cabinet with red danger barrier tape',
      'Dispatch certified electrical technician for Megger test and cable replacement',
    ];
    hira = 'NFPA 70E / OSHA Electrical Risk Assessment: Inspect insulation integrity and grounding.',
    training = ['Electrical Safety for Non-Electricians (TRN-301)', 'Arc Flash Awareness'];
    hierarchy = 'Engineering Control: Route cables through rigid metallic conduit with RCD protection.';
  } else if (text.includes('height') || text.includes('ladder') || text.includes('scaffold') || text.includes('fall') || text.includes('roof')) {
    category = 'Work at Height';
    riskLevel = 'CRITICAL';
    potentialHazard = 'Fall from Elevation / Unprotected Edge Hazard';
    consequence = 'High-impact fall resulting in severe trauma or fatality.';
    immediateControls = [
      'Halt all elevated work immediately until 100% tie-off is established',
      'Inspect harness, lanyard, and anchor point rating (minimum 22.2 kN)',
      'Tag out defective ladder or scaffold platform with red DO NOT USE tag',
    ];
    hira = 'Work at Height Risk Matrix: Audit fall clearance calculations and anchor points.';
    training = ['Working at Heights & Fall Arrest (TRN-401)', 'Scaffold Safety Inspection'];
    hierarchy = 'Elimination / Engineering: Install collective edge protection (handrails/toe-boards).';
  } else if (text.includes('chemical') || text.includes('fume') || text.includes('acid') || text.includes('solvent') || text.includes('toxic') || text.includes('odor')) {
    category = 'Chemical';
    riskLevel = 'HIGH';
    potentialHazard = 'Chemical Exposure / Toxic Vapor & Inhalation Risk';
    consequence = 'Respiratory irritation, chemical burns, or chronic health impact.';
    immediateControls = [
      'Ensure local exhaust ventilation (LEV) is running at rated flow velocity',
      'Equip operators with designated chemical-resistant gloves and vapor respirators',
      'Check Safety Data Sheet (SDS) Section 8 for exposure limits and first aid',
    ];
    hira = 'COSHH / Chemical Risk Assessment: Measure airborne VOC/particulate concentration.',
    training = ['Hazardous Chemical Safety & SDS (TRN-108)', 'Respiratory Protection Fit-Testing'];
    hierarchy = 'Substitution / Engineering: Switch to low-VOC solvent and enclose dispensing station.';
  }

  return {
    potentialHazard,
    suggestedCategory: category,
    suggestedRiskLevel: riskLevel,
    possibleConsequences: consequence,
    immediateControls,
    recommendedHira: hira,
    relevantTraining: training,
    hierarchyRecommendation: hierarchy,
    isSimulated: true,
  };
}

// Domain-specific 5-Why generator fallback
function buildDeterministic5Why(problem: string) {
  const text = (problem || '').toLowerCase();
  let why1 = `Why did "${problem}" occur? — Physical barrier, warning, or operational parameter failed to prevent the deviation.`;
  let why2 = 'Why did it fail to prevent the deviation? — Standard operating procedure (SOP) or pre-start check did not verify barrier effectiveness.';
  let why3 = 'Why was barrier effectiveness not verified? — Maintenance and inspection checklists lacked quantified tolerance criteria.';
  let why4 = 'Why were tolerance criteria missing? — Management of Change (MOC) review did not include cross-functional HSE validation during last equipment modification.';
  let why5 = 'ROOT CAUSE (Why 5): Absence of integrated digital safety gate in the work order release process ensuring mandatory HSE verification prior to re-energization.';
  let rootCause = 'Absence of integrated digital safety gate in the work order release process ensuring mandatory HSE verification prior to re-energization.';
  let capa = 'Establish mandatory digital MOC sign-off requirement and install physical interlock barrier before equipment is released.';

  if (text.includes('forklift') || text.includes('mast') || text.includes('traffic')) {
    why1 = `Why did "${problem}" occur? — Forklift was operated with mast elevated while traversing corridor.`;
    why2 = 'Why was the mast elevated during transit? — Operator had retrieved a high pallet and moved vehicle before lowering mast.';
    why3 = 'Why did operator move before lowering? — Vehicle lacked an automated high-mast speed limiter or auto-lower travel interlock.';
    why4 = 'Why was there no travel interlock? — Legacy rolling stock procurement specifications did not mandate mast-height electro-hydraulic cutoff.';
    why5 = 'ROOT CAUSE (Why 5): Fleet engineering standards lacked retrofitting mandate for active engineering height sensors on all operational forklifts.';
    rootCause = 'Fleet engineering standards lacked retrofitting mandate for active engineering height sensors on all operational forklifts.';
    capa = 'Retrofit all plant forklifts with height limit proximity switches and automatic transit speed interlocks.';
  } else if (text.includes('oil') || text.includes('leak') || text.includes('slip')) {
    why1 = `Why did "${problem}" occur? — Fluid escaped from a compromised hydraulic fitting onto the walking surface.`;
    why2 = 'Why did the hydraulic fitting leak? — O-ring seal suffered premature thermal degradation beyond rated duty cycles.';
    why3 = 'Why did seal degrade prematurely? — Hydraulic system operated at elevated temperature due to clogged heat exchanger fins.';
    why4 = 'Why was heat exchanger clogged? — Preventive maintenance interval was fixed calendar-based instead of condition/telemetry-based.';
    why5 = 'ROOT CAUSE (Why 5): Asset management system lacked predictive thermal/differential pressure monitoring and dynamic PM triggers.';
    rootCause = 'Asset management system lacked predictive thermal/differential pressure monitoring and dynamic PM triggers.';
    capa = 'Install automated temperature & pressure differential telemetry sensors with auto-generated work order alerts.';
  }

  const whys = [why1, why2, why3, why4, why5];
  return {
    whys,
    why1,
    why2,
    why3,
    why4,
    why5,
    rootCause,
    recommendedCorrectiveAction: capa,
    isSimulated: true,
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // --- API Endpoints ---
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'SAFETY360 Industrial Platform Backend',
      version: '1.0.0-prototype',
      timestamp: new Date().toISOString(),
    });
  });

  // 1. AI Safety Copilot Chat
  app.post('/api/gemini/copilot-chat', async (req: Request, res: Response) => {
    const { message, context } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        reply: `**Safety Copilot Advisory**:\n\nRegarding your inquiry: "${message}"\n\n1. **Core Principle**: Stop work immediately if any immediate danger to life or health exists. Never bypass engineering controls.\n2. **Hierarchy of Controls**: Prioritize Elimination or Engineering barriers before relying on administrative rules or PPE.\n3. **Actionable Steps**: Isolate the area, report the observation, and log a formal CAPA ticket.\n\n*Note: Prototype AI guidance is informational. Always follow site-approved safety procedures.*`,
        isSimulated: true,
      });
    }

    try {
      const systemInstruction = `You are "Safety Copilot", an elite industrial health, safety, and environmental (HSE) AI expert for SAFETY360.
You specialize in manufacturing safety, engine assembly, machining, ergonomics, LOTO, machine guarding, and vehicle-pedestrian segregation.
Principles to follow:
- Emphasize: "See the Risk. Stop the Risk. Fix the Risk."
- Follow the Hierarchy of Controls (Elimination > Substitution > Engineering Controls > Administrative Controls > PPE).
- Recommend structured 5-Why Root Cause Analysis and barrier verification.
- Always include a brief reminder that AI advice is informational and site safety procedures take precedence.
- Keep tone professional, crisp, and actionable.`;

      const result = await generateWithFallback(ai, {
        contents: `Context: ${context || 'Industrial Manufacturing Plant'}\nUser Question: ${message}`,
        systemInstruction,
        temperature: 0.7,
      });

      res.json({
        reply: result.text || 'Unable to generate response from Safety Copilot.',
        isSimulated: false,
        modelUsed: result.modelUsed,
      });
    } catch (error: any) {
      console.warn('[SAFETY360] Serving high-fidelity Copilot fallback due to temporary AI unavailability.');
      res.json({
        reply: `**Safety Copilot Advisory**:\n\nTo address your query regarding "${message}":\n\n1. **Immediate Action**: Isolate the hazard area and notify the area safety supervisor.\n2. **Control Strategy**: Apply the Hierarchy of Controls — prioritize physical barrier interlocks or engineering dampening.\n3. **Formal Escalation**: Log this observation in SAFETY360 to generate a tracked Corrective Action (CAPA).\n\n*Note: Operating in resilient safety advisory mode.*`,
        isSimulated: true,
      });
    }
  });

  // 2. AI Hazard Analysis & Auto-Triage
  app.post('/api/gemini/analyze-hazard', async (req: Request, res: Response) => {
    const { rawDescription } = req.body;
    if (!rawDescription) {
      return res.status(400).json({ error: 'Description is required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json(buildDeterministicHazardAnalysis(rawDescription));
    }

    try {
      const prompt = `Analyze this industrial safety observation from a factory floor:
"${rawDescription}"

Output a valid JSON object with the following fields:
- potentialHazard: string (concise title of hazard)
- suggestedCategory: string (one of: 'Machine Safety', 'Vehicle / Forklift', 'Hand Safety', 'Ergonomics', 'Electrical', 'Fire', 'Chemical', 'Slip / Trip / Fall', 'Lifting & Rigging', 'Work at Height', 'Lockout / Tagout', 'PPE', 'Other')
- suggestedRiskLevel: string ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')
- possibleConsequences: string
- immediateControls: array of strings (3 clear actionable bullet points)
- recommendedHira: string
- relevantTraining: array of strings
- hierarchyRecommendation: string (e.g. Elimination, Engineering Control, etc.)`;

      const result = await generateWithFallback(ai, {
        contents: prompt,
        responseMimeType: 'application/json',
        temperature: 0.3,
      });

      let parsed = {};
      try {
        parsed = JSON.parse(result.text || '{}');
      } catch {
        parsed = { raw: result.text };
      }

      res.json({
        ...parsed,
        isSimulated: false,
        modelUsed: result.modelUsed,
      });
    } catch (error: any) {
      console.warn('[SAFETY360] Serving high-fidelity hazard classification fallback due to temporary AI unavailability.');
      res.json(buildDeterministicHazardAnalysis(rawDescription));
    }
  });

  // 3. AI 5-Why Root Cause Helper (handles both /rca-assistant and /rca-generator)
  const handleRcaRequest = async (req: Request, res: Response) => {
    const problemStatement = req.body.problemStatement || req.body.incidentTitle || 'Equipment failure during production';
    const ai = getGeminiClient();

    if (!ai) {
      return res.json(buildDeterministic5Why(problemStatement));
    }

    try {
      const prompt = `Conduct a rigorous industrial 5-Why Root Cause Analysis for this event in a manufacturing plant:
"${problemStatement}"

Return a JSON object with:
- whys: array of 5 strings representing Why 1 to Why 5
- why1: string
- why2: string
- why3: string
- why4: string
- why5: string
- rootCause: string
- recommendedCorrectiveAction: string`;

      const result = await generateWithFallback(ai, {
        contents: prompt,
        responseMimeType: 'application/json',
        temperature: 0.4,
      });

      const parsed = JSON.parse(result.text || '{}');
      // Ensure whys array exists
      if (!parsed.whys || !Array.isArray(parsed.whys)) {
        parsed.whys = [
          parsed.why1 || `Why 1: Initial failure during operation`,
          parsed.why2 || `Why 2: Condition was not detected during pre-shift check`,
          parsed.why3 || `Why 3: Inspection checklist lacked specific acceptance criteria`,
          parsed.why4 || `Why 4: Management of Change review was bypassed`,
          parsed.why5 || `Why 5 (Root Cause): Lack of integrated digital gate requiring HSE sign-off`,
        ];
      }

      res.json({
        ...parsed,
        isSimulated: false,
        modelUsed: result.modelUsed,
      });
    } catch (error) {
      console.warn('[SAFETY360] Serving high-fidelity 5-Why analysis fallback due to temporary AI unavailability.');
      res.json(buildDeterministic5Why(problemStatement));
    }
  };

  app.post('/api/gemini/rca-assistant', handleRcaRequest);
  app.post('/api/gemini/rca-generator', handleRcaRequest);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SAFETY360 Server listening on port ${PORT}`);
  });
}

startServer();

