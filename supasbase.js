
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://jmypdzytnkymuzkenbwk.supabase.co';

const SUPABASE_KEY = 'sb_publishable_eeIfIPz-s7ra5rXkYnqD_Q_jIXG7Pr5';

export const supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
