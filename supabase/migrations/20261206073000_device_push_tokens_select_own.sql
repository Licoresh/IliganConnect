-- The app registers push tokens with an upsert (INSERT ... ON CONFLICT DO UPDATE), which needs SELECT on the row.
grant select on public.device_push_tokens to authenticated;

create policy "Residents read their own push devices"
  on public.device_push_tokens
  for select
  to authenticated
  using (user_id = (select auth.uid()));
