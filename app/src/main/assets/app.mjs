import { Atmosphere } from './audio.mjs';
import { SpaceBackdrop } from './space.mjs';

const $ = selector => document.querySelector(selector);
const key = 'ultimate-universe-preferences-v1';
const defaults = { music: true, musicVolume: 30, effects: true, effectsVolume: 40, textSize: 100, reduceMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, contrast: false };
const preferences = { ...defaults };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  for (const field of ['music', 'reduceMotion', 'contrast']) if (typeof saved?.[field] === 'boolean') preferences[field] = saved[field];
  for (const field of ['effectsVolume', 'textSize']) if (Number.isFinite(saved?.[field])) preferences[field] = Math.max(field === 'textSize' ? 100 : 0, Math.min(field === 'textSize' ? 125 : 100, saved[field]));
  // The volume slider now includes mute; keep the old mute preference visible as 0%.
  if (saved?.effects === false) preferences.effectsVolume = 0;
} catch { /* Preferences are optional in restricted storage contexts. */ }
let scene = 'home', viewTransition, navigationRevision = 0;
const invokers = new WeakMap();
const space = new SpaceBackdrop($('#space-background'));
const atmosphere = new Atmosphere(preferences);

function save() { try { localStorage.setItem(key, JSON.stringify(preferences)); } catch { /* Session preferences still work. */ } }
function apply() {
  document.documentElement.style.setProperty('--text-scale', preferences.textSize / 100);
  document.body.classList.toggle('reduce-motion', preferences.reduceMotion);
  document.body.classList.toggle('high-contrast', preferences.contrast);
  for (const [selector, value] of [['#music-toggle', preferences.music], ['#motion-toggle', preferences.reduceMotion], ['#contrast-toggle', preferences.contrast]]) $(selector).setAttribute('aria-checked', String(value));
  for (const [id, field, output] of [['effects-volume', 'effectsVolume', 'effects-value'], ['text-size', 'textSize', 'text-value']]) {
    $(`#${id}`).value = preferences[field]; $(`#${output}`).textContent = `${preferences[field]}%`;
    $(`#${id}`).setAttribute('aria-valuetext', `${preferences[field]} procent`);
  }
  atmosphere.sync();
}
function openDialog(id) {
  const dialog = $(`#${id}`); if (dialog.open) return;
  invokers.set(dialog, document.activeElement); dialog.showModal(); document.body.style.overflow = 'hidden';
}
function closeDialog(dialog) {
  if (!dialog.open || dialog.classList.contains('closing')) return;
  const reduced = preferences.reduceMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { dialog.close(); return; }
  dialog.classList.add('closing');
  const current = getComputedStyle(dialog);
  const animation = dialog.animate([{ opacity: current.opacity, transform: current.transform }, { opacity: 0, transform: 'translateY(8px) scale(.99)' }], { duration: 170, easing: 'cubic-bezier(.4,0,1,1)' });
  animation.finished.catch(() => {}).then(() => { dialog.classList.remove('closing'); dialog.close(); });
}
function setScene(value) {
  const revision = ++navigationRevision;
  scene = value;
  viewTransition?.skipTransition();
  const update = () => {
    if (revision !== navigationRevision) return;
    $('#home').hidden = value !== 'home'; $('#explore').hidden = value !== 'explore';
    window.scrollTo({ top: 0, behavior: 'instant' });
    const heading = $(value === 'home' ? '#app-title' : '#explore-title'); heading.tabIndex = -1; heading.focus({ preventScroll: true });
    if (!document.startViewTransition && !preferences.reduceMotion) $(value === 'home' ? '#home' : '#explore').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});
  };
  if (document.startViewTransition && !preferences.reduceMotion && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    viewTransition = document.startViewTransition(update); viewTransition.finished.catch(() => {});
  } else update();
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(dialog); });
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDialog(dialog); } });
  dialog.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.style.overflow = ''; invokers.get(dialog)?.focus(); });
}
document.querySelectorAll('.settings-open').forEach(button => button.addEventListener('click', () => openDialog('settings-dialog')));
document.querySelectorAll('.dialog-close').forEach(button => button.addEventListener('click', () => closeDialog($('#settings-dialog'))));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => closeDialog($(`#${button.dataset.close}`))));
document.querySelectorAll('.exit-open').forEach(button => button.addEventListener('click', () => openDialog('exit-dialog')));
$('#start-button').addEventListener('click', () => setScene('explore'));
$('.home-back').addEventListener('click', () => setScene('home'));

for (const [id, field] of [['music-toggle', 'music'], ['motion-toggle', 'reduceMotion'], ['contrast-toggle', 'contrast']]) {
  $(`#${id}`).addEventListener('click', () => { preferences[field] = !preferences[field]; save(); apply(); });
}
for (const [id, field] of [['effects-volume', 'effectsVolume'], ['text-size', 'textSize']]) {
  $(`#${id}`).addEventListener('input', event => { preferences[field] = Number(event.target.value); save(); apply(); });
}
$('#effects-volume').addEventListener('change', () => atmosphere.click());
$('#exit-confirm').addEventListener('click', () => {
  atmosphere.closed = true; atmosphere.player.pause(); space.setActive(false); $('#exit-dialog').close();
  if (typeof window.UniverseHost?.closeApp === 'function') window.UniverseHost.closeApp();
  else { $('.app-shell').inert = true; $('#closed-view').hidden = false; $('#reopen-button').focus(); }
});
$('#reopen-button').addEventListener('click', () => { atmosphere.closed = false; $('.app-shell').inert = false; $('#closed-view').hidden = true; setScene('home'); atmosphere.sync(); space.setActive(true); });
document.addEventListener('pointerdown', event => { if (!event.target.closest('#music-toggle')) atmosphere.activate(); }, { passive: true });
document.addEventListener('keydown', () => atmosphere.activate());
document.addEventListener('click', event => { if (event.target.closest('button')) { atmosphere.activate(); atmosphere.click(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) atmosphere.pause(); else atmosphere.resume(); space.setActive(!document.hidden); });
window.addEventListener('pagehide', () => { atmosphere.pause(); space.setActive(false); });
window.universeGuide = {
  pause() { atmosphere.pause(); space.setActive(false); }, resume() { atmosphere.resume(); space.setActive(true); },
  back() {
    const dialogs = [...document.querySelectorAll('dialog[open]')];
    if (dialogs.length) closeDialog(dialogs.at(-1)); else if (scene !== 'home') setScene('home'); else openDialog('exit-dialog');
    return true;
  }
};
apply();
