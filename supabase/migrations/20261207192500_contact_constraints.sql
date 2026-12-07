-- Mawasem El Khairat — contact_messages constraints (7 Dec 2026)
-- Length + non-empty checks so spam/empty form submissions cannot be stored.
-- Table is empty (test row deleted), so the constraints apply cleanly.

alter table public.contact_messages
  add constraint contact_name_len
    check (char_length(btrim(name)) between 2 and 100),
  add constraint contact_phone_len
    check (char_length(btrim(phone)) between 7 and 20),
  add constraint contact_message_len
    check (char_length(btrim(message)) between 10 and 2000),
  add constraint contact_email_len
    check (email is null or (char_length(btrim(email)) between 5 and 254
           and btrim(email) like '%@%.%'));
