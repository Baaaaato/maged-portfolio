-- Atomic, admin-only JSONB merge for concurrent RO'YA dashboard editors.
-- This function runs as the caller and remains protected by site_settings RLS.
create or replace function public.merge_roya_site_content(p_patch jsonb)
returns jsonb
language plpgsql
set search_path = public
as $$
declare
  v_site_content jsonb;
  v_patch jsonb := coalesce(p_patch, '{}'::jsonb);
  v_brand jsonb;
begin
  if auth.uid() is null or not exists (
    select 1 from public.admin_users a where a.user_id = auth.uid()
  ) then
    raise exception 'Administrator access required.' using errcode = '42501';
  end if;

  update public.site_settings
  set site_content =
    (
      coalesce(site_content, '{}'::jsonb)
      || (v_patch - 'brand' - 'en' - 'ar')
    )
    || case
      when v_patch ? 'brand' then
        jsonb_build_object(
          'brand',
          (
            coalesce(site_content -> 'brand', '{}'::jsonb)
            || (coalesce(v_patch -> 'brand', '{}'::jsonb) - 'colors' - 'typography')
            || jsonb_build_object(
              'colors',
              coalesce(site_content #> '{brand,colors}', '{}'::jsonb)
              || coalesce(v_patch #> '{brand,colors}', '{}'::jsonb),
              'typography',
              coalesce(site_content #> '{brand,typography}', '{}'::jsonb)
              || coalesce(v_patch #> '{brand,typography}', '{}'::jsonb)
            )
          )
        )
      else '{}'::jsonb
    end
    || case when v_patch ? 'en' then
      jsonb_build_object('en', coalesce(site_content -> 'en', '{}'::jsonb) || coalesce(v_patch -> 'en', '{}'::jsonb))
      else '{}'::jsonb end
    || case when v_patch ? 'ar' then
      jsonb_build_object('ar', coalesce(site_content -> 'ar', '{}'::jsonb) || coalesce(v_patch -> 'ar', '{}'::jsonb))
      else '{}'::jsonb end,
    updated_at = now()
  where id = 1
  returning site_content into v_site_content;

  if not found then
    raise exception 'Website settings row was not found.';
  end if;

  return v_site_content;
end;
$$;

revoke all on function public.merge_roya_site_content(jsonb) from public;
grant execute on function public.merge_roya_site_content(jsonb) to authenticated;
