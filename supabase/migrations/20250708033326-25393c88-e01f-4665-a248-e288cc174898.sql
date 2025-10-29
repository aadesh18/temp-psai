-- Fix infinite recursion in enhanced_messages RLS policy
DROP POLICY IF EXISTS "Users can view their thread messages" ON public.enhanced_messages;

-- Create a proper RLS policy without recursion
CREATE POLICY "Users can view their thread messages" ON public.enhanced_messages
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.enhanced_message_threads 
    WHERE enhanced_message_threads.id = enhanced_messages.thread_id 
    AND enhanced_message_threads.created_by = auth.uid()
  )
);