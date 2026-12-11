alter table public.product_categories add constraint product_categories_slug_format check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
alter table public.products add constraint products_slug_format check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
alter table public.customers add constraint customers_name_length check(length(trim(full_name)) between 2 and 160);
alter table public.customers add constraint customers_phone_length check(length(trim(phone)) between 7 and 32);
alter table public.customers add constraint customers_email_length check(email is null or length(email)<=254);
alter table public.orders add constraint orders_shipping_name_length check(length(trim(shipping_name)) between 2 and 160);
alter table public.orders add constraint orders_shipping_phone_length check(length(trim(shipping_phone)) between 7 and 32);
alter table public.orders add constraint orders_address_length check(length(trim(address_line)) between 5 and 300);
alter table public.orders add constraint orders_area_length check(length(trim(area)) between 1 and 120);
alter table public.orders add constraint orders_city_length check(length(trim(city)) between 1 and 120);
alter table public.orders add constraint orders_delivery_note_length check(delivery_note is null or length(delivery_note)<=500);
alter table public.order_status_history add constraint order_history_status_valid check(status in('pending','confirmed','processing','shipped','delivered','cancelled','returned'));
alter table public.inventory_movements add constraint inventory_movement_reason_length check(length(trim(reason)) between 2 and 240);

create or replace function private.check_checkout_rate_limit() returns boolean language plpgsql security definer set search_path='' as $$
declare v_bucket text; attempts int;
begin
 v_bucket:=encode(extensions.digest(split_part(coalesce(current_setting('request.headers',true)::json->>'x-forwarded-for',current_setting('request.headers',true)::json->>'x-real-ip','unknown'),',',1),'sha256'),'hex');
 perform pg_advisory_xact_lock(hashtext(v_bucket));
 delete from private.checkout_attempts where attempted_at<now()-interval '1 hour';
 select count(*) into attempts from private.checkout_attempts where private.checkout_attempts.bucket=v_bucket and attempted_at>now()-interval '10 minutes';
 if attempts>=20 then return false; end if;
 insert into private.checkout_attempts(bucket) values(v_bucket);
 return true;
end; $$;
create or replace function public.place_cod_order(p_idempotency_key uuid,p_tracking_token text,p_customer jsonb,p_shipping jsonb,p_items jsonb) returns jsonb language plpgsql security invoker set search_path='' as $$
begin
 if not private.check_checkout_rate_limit() then raise exception 'Too many checkout attempts. Please wait and try again.'; end if;
 return private.place_cod_order(p_idempotency_key,p_tracking_token,p_customer,p_shipping,p_items);
end; $$;
