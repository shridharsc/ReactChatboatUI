// supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://aqjcmqvixwengijuwyzv.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFxamNtcXZpeHdlbmdpanV3eXp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc5MjE1OTYsImV4cCI6MjA2MzQ5NzU5Nn0.f98YJKB-QbEQDEiX74JfmsmjbL57COzFoON_W8BFAow';

export default createClient(supabaseUrl, supabaseKey);

