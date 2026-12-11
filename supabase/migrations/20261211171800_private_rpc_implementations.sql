-- Keep definer privileges inside an unexposed schema; expose only invoker wrappers.
alter function public.check_checkout_rate_limit() set schema private;
alter function public.place_cod_order(uuid,text,jsonb,jsonb,jsonb) set schema private;
alter function public.track_cod_order(text,text) set schema private;
alter function public.admin_update_order_status(uuid,text,text) set schema private;
alter function public.admin_set_cod_collected(uuid) set schema private;
alter function public.admin_adjust_inventory(uuid,integer,text) set schema private;
alter function public.admin_update_shipping(numeric,boolean) set schema private;
alter function public.admin_save_product(uuid,text,text,text,boolean,boolean,uuid,text,text,numeric,integer) set schema private;
alter function public.admin_save_product_image(uuid,text,text) set schema private;

grant usage on schema private to anon,authenticated;
create function public.check_checkout_rate_limit() returns boolean language sql security invoker set search_path='' as $$ select private.check_checkout_rate_limit() $$;
create function public.place_cod_order(p_idempotency_key uuid,p_tracking_token text,p_customer jsonb,p_shipping jsonb,p_items jsonb) returns jsonb language sql security invoker set search_path='' as $$ select private.place_cod_order(p_idempotency_key,p_tracking_token,p_customer,p_shipping,p_items) $$;
create function public.track_cod_order(p_order_number text,p_tracking_token text) returns jsonb language sql stable security invoker set search_path='' as $$ select private.track_cod_order(p_order_number,p_tracking_token) $$;
create function public.admin_update_order_status(p_order_id uuid,p_status text,p_note text default null) returns void language sql security invoker set search_path='' as $$ select private.admin_update_order_status(p_order_id,p_status,p_note) $$;
create function public.admin_set_cod_collected(p_order_id uuid) returns void language sql security invoker set search_path='' as $$ select private.admin_set_cod_collected(p_order_id) $$;
create function public.admin_adjust_inventory(p_variant_id uuid,p_delta integer,p_reason text) returns void language sql security invoker set search_path='' as $$ select private.admin_adjust_inventory(p_variant_id,p_delta,p_reason) $$;
create function public.admin_update_shipping(p_fee numeric,p_enabled boolean) returns void language sql security invoker set search_path='' as $$ select private.admin_update_shipping(p_fee,p_enabled) $$;
create function public.admin_save_product(p_id uuid,p_name text,p_slug text,p_description text,p_published boolean,p_featured boolean,p_variant_id uuid,p_variant_name text,p_sku text,p_price numeric,p_stock integer) returns uuid language sql security invoker set search_path='' as $$ select private.admin_save_product(p_id,p_name,p_slug,p_description,p_published,p_featured,p_variant_id,p_variant_name,p_sku,p_price,p_stock) $$;
create function public.admin_save_product_image(p_product_id uuid,p_storage_path text,p_alt_text text) returns uuid language sql security invoker set search_path='' as $$ select private.admin_save_product_image(p_product_id,p_storage_path,p_alt_text) $$;

revoke all on function public.check_checkout_rate_limit(),public.place_cod_order(uuid,text,jsonb,jsonb,jsonb),public.track_cod_order(text,text),public.admin_update_order_status(uuid,text,text),public.admin_set_cod_collected(uuid),public.admin_adjust_inventory(uuid,integer,text),public.admin_update_shipping(numeric,boolean),public.admin_save_product(uuid,text,text,text,boolean,boolean,uuid,text,text,numeric,integer),public.admin_save_product_image(uuid,text,text) from public;
grant execute on function public.check_checkout_rate_limit(),public.place_cod_order(uuid,text,jsonb,jsonb,jsonb),public.track_cod_order(text,text) to anon,authenticated;
grant execute on function public.admin_update_order_status(uuid,text,text),public.admin_set_cod_collected(uuid),public.admin_adjust_inventory(uuid,integer,text),public.admin_update_shipping(numeric,boolean),public.admin_save_product(uuid,text,text,text,boolean,boolean,uuid,text,text,numeric,integer),public.admin_save_product_image(uuid,text,text) to authenticated;
