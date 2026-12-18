import assert from 'node:assert/strict';
import test from 'node:test';
import { getTranslated, uzSearchKey, uzText } from '../shared/translate.ts';

test('Uzbek catalog copy uses the new alphabet without modifying saved translations', () => {
  const translations = { uz: { name: 'Yog‘och shkaf' }, ru: { name: 'Шкаф Hettich' } };
  assert.equal(getTranslated(translations, 'uz', 'name', ''), 'Yoğoç şkaf');
  assert.equal(translations.uz.name, 'Yog‘och shkaf');
  assert.equal(getTranslated(translations, 'ru', 'name', ''), 'Шкаф Hettich');
  assert.equal(getTranslated({}, 'uz', 'name', "O'lcham bo'yicha"), 'Ölçam böyiça');
  assert.equal(uzText("TOSHKENT, CHILONZOR · GʻISHT · O‘LCHOV"), 'TOŞKENT, ÇILONZOR · ĞIŞT · ÖLÇOV');
  assert.equal(uzText('Ma’lumot, eʼlon, Isʼhoq, bog‘'), 'Maʼlumot, eʼlon, Isʼhoq, boğ');
  assert.equal(uzText('Ölçov, Toşkent, yoğoç'), 'Ölçov, Toşkent, yoğoç');
});

test('links, labels in other languages and product identifiers are preserved', () => {
  const text = 'Hettich Bosch GIOMETRIE SH-301 https://giometrie.uz/oshxona info@oshxona.uz';
  assert.equal(uzText(text), text);
  assert.equal(uzText('Shkaf', 'ru'), 'Shkaf');
  assert.equal(getTranslated(null, 'uz', 'value', 'oshxona-shkaf', false), 'oshxona-shkaf');
});

test('search accepts new, old, decomposed and plain keyboard input', () => {
  for (const group of [
    ['Oshxona', 'OŞXONA', 'oşxona'.normalize('NFD')],
    ['yoğoç', 'yogoch', 'Yogʻoch', 'YOG’OCH', "Yog'och", 'Yog‘och'],
    ['ölçam', 'olcham', 'o‘lcham', 'ÖLÇAM'.normalize('NFD')],
    ['maʼlumot', "ma'lumot", 'malumot'],
  ]) assert.equal(new Set(group.map(uzSearchKey)).size, 1);
});
