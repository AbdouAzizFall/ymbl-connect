-- Corriger les fonctions avec search_path manquant

-- Mettre à jour la fonction generate_qr_code
CREATE OR REPLACE FUNCTION public.generate_qr_code()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  qr_code TEXT;
BEGIN
  qr_code := 'YDS-' || upper(substr(md5(random()::text), 1, 8));
  RETURN qr_code;
END;
$$;

-- Mettre à jour la fonction update_updated_at_column
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;