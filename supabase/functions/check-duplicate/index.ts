import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { documentType, fullName, dateOfBirth } = await req.json();
    
    const authHeader = req.headers.get('Authorization')!;
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      throw new Error('Unauthorized');
    }

    console.log('Checking for duplicates:', { documentType, fullName, dateOfBirth });

    // Vérifier s'il existe une demande similaire dans les 30 derniers jours
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data: existingRequests, error: checkError } = await supabase
      .from('requests')
      .select('*')
      .eq('user_id', user.id)
      .eq('document_type', documentType)
      .eq('full_name', fullName)
      .eq('date_of_birth', dateOfBirth)
      .gte('created_at', thirtyDaysAgo.toISOString())
      .in('status', ['pending', 'in_review', 'ready']);

    if (checkError) {
      console.error('Error checking duplicates:', checkError);
      throw checkError;
    }

    const isDuplicate = existingRequests && existingRequests.length > 0;

    // Enregistrer la tentative de vérification
    const { error: logError } = await supabase
      .from('duplicate_checks')
      .insert({
        user_id: user.id,
        document_type: documentType,
        full_name: fullName,
        date_of_birth: dateOfBirth
      });

    if (logError) {
      console.error('Error logging duplicate check:', logError);
    }

    console.log('Duplicate check result:', { isDuplicate, count: existingRequests?.length || 0 });

    return new Response(
      JSON.stringify({ 
        isDuplicate,
        existingRequest: isDuplicate ? existingRequests[0] : null
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in check-duplicate function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});