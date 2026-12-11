-- Public catalog RLS checks call this helper; it reveals only whether the current
-- request is an administrator (always false for anonymous requests).
grant execute on function private.is_admin() to anon;
