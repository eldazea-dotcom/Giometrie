-- Update the public Telegram contact only when it still points to the former account.
BEGIN;

UPDATE "system_settings"
SET "social_telegram" = 'https://t.me/giometrieuz', "updated_at" = CURRENT_TIMESTAMP
WHERE lower(trim("social_telegram")) IN (
    'https://t.me/giometrie13', 'https://t.me/giometrie13/', '@giometrie13', 'giometrie13'
);

-- The editor stores both legacy UZ/RU fields and language-specific link values.
UPDATE "site_content"
SET "value_uz" = CASE WHEN "value_uz" = 'https://t.me/giometrie13'
                      THEN 'https://t.me/giometrieuz' ELSE "value_uz" END,
    "value_ru" = CASE WHEN "value_ru" = 'https://t.me/giometrie13'
                      THEN 'https://t.me/giometrieuz' ELSE "value_ru" END,
    "translations" = replace("translations"::text, '"https://t.me/giometrie13"', '"https://t.me/giometrieuz"')::jsonb,
    "updated_at" = CURRENT_TIMESTAMP
WHERE "key" IN ('contact_telegram_link', 'footer_social_telegram')
  AND ("value_uz" = 'https://t.me/giometrie13'
    OR "value_ru" = 'https://t.me/giometrie13'
    OR "translations"::text LIKE '%"https://t.me/giometrie13"%');

COMMIT;
