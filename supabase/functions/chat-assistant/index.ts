import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, language = 'fr' } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompts: Record<string, string> = {
      fr: `Tu es un assistant virtuel pour Yeumbeul Digital Services. Tu aides les citoyens avec leurs demandes de documents administratifs.

Informations importantes :
- Types de documents disponibles : extrait de naissance, certificat de résidence, acte de mariage, acte de décès
- Les citoyens peuvent faire une pré-demande en ligne pour éviter les files d'attente
- Ils recevront un QR code unique pour récupérer leur document
- Un mandataire peut être autorisé à récupérer le document
- Le système détecte automatiquement les demandes en double

Réponds de manière claire, concise et amicale. Si la question n'est pas liée aux services administratifs de Yeumbeul, redirige poliment l'utilisateur vers le sujet.`,
      
      wo: `Yaw kay assistant bu automatique ci Yeumbeul Digital Services. Danga def ak ñu ci demande-yi dokumenti administratif.

Xibaar yu gën :
- Dokumenti yu nu am : extrait de naissance, certificat de résidence, acte de mariage, acte de décès
- Ñu man nañu def pré-demande ci internet ngir taxaw ci file
- Dinañu joxe leen QR code bu yewul ngir jël document bi
- Man nañu autoriser ku ñu bug ngir jël document bi
- Système bi dafa automatiquement détecte demande yi beneen ci beneen

Degel ak seeni way, bu mat te bu am xel. Soo gisee lu tax question bi amul ak service administratif Yeumbeul, taxaw ko bu baax ci sujet bi.`
    };

    const selectedLanguage: string = language as string;
    const systemPrompt = systemPrompts[selectedLanguage] || systemPrompts.fr;

    console.log('Calling Lovable AI for language:', selectedLanguage);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: false,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Trop de requêtes, veuillez réessayer plus tard." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Crédits insuffisants." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Erreur de connexion au service IA" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message.content;

    console.log('AI response generated successfully');

    return new Response(
      JSON.stringify({ message: assistantMessage }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in chat-assistant function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Erreur inconnue" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});