/**
 * Enquiry form (/talep): validation, accessible multi-select and hand-off.
 * No backend exists, so a valid form opens a prefilled WhatsApp chat (wa.me)
 * or a prefilled email (mailto:) — nothing is stored, logged or sent from here.
 */
import { site, whatsappLink } from '@/config/site';
import type { Dictionary } from '@/i18n/tr';

type Enquiry = Dictionary['enquiry'];
type Copy = {
  errors: Enquiry['errors'];
  status: Enquiry['status'];
  message: Enquiry['message'];
  services: { placeholder: string; selected: string; remove: string; other: string };
  preference: Enquiry['form']['preference'];
};

const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
if (form) initEnquiry(form);

function initEnquiry(form: HTMLFormElement) {
  const copy: Copy = JSON.parse(form.querySelector('[data-enquiry-copy]')!.textContent ?? '{}');
  const $ = <T extends Element = HTMLInputElement>(sel: string) => form.querySelector<T>(sel)!;

  const destination = $('#f-destination');
  const start = $('#f-start');
  const end = $('#f-end');
  const guests = $('#f-guests');
  const other = $('#f-other');
  const otherField = $<HTMLElement>('[data-other]');
  const details = $<HTMLTextAreaElement>('#f-details');
  const name = $('#f-name');
  const phone = $('#f-phone');
  const email = $('#f-email');
  const consent = $('#f-consent');
  const summary = $<HTMLElement>('[data-summary]');
  const status = $<HTMLElement>('[data-status]');
  const ms = initMultiSelect(form, copy, (selected) => {
    const showOther = selected.includes(copy.services.other);
    otherField.hidden = !showOther;
    other.required = showOther;
  });

  /* ───────── Dates: no past dates, end never before start ───────── */
  const today = localISODate(new Date());
  start.min = today;
  end.min = today;
  start.addEventListener('change', () => {
    end.min = start.value && start.value > today ? start.value : today;
  });

  /* ───────── Character counter ───────── */
  const counter = $<HTMLElement>('[data-counter]');
  const updateCounter = () => {
    counter.textContent = String(details.value.length);
    counter.parentElement!.classList.toggle('is-near', details.value.length >= 900);
  };
  details.addEventListener('input', updateCounter);
  updateCounter();

  /* ───────── Validation ───────── */
  type Rule = { input: HTMLElement; error: string; check: () => string | null };
  const e = copy.errors;
  const rules: Record<string, Rule> = {
    destination: { input: destination, error: 'err-destination', check: () => (destination.value.trim() ? null : e.destination) },
    start: {
      input: start,
      error: 'err-start',
      check: () => (!start.value ? e.startDate : start.value < today ? e.pastDate : null),
    },
    end: {
      input: end,
      error: 'err-end',
      check: () => {
        if (!end.value) return null;
        if (start.value && end.value < start.value) return e.endDate;
        return end.value < today ? e.pastDate : null;
      },
    },
    guests: {
      input: guests,
      error: 'err-guests',
      check: () => (/^\d+$/.test(guests.value.trim()) && Number(guests.value) >= 1 ? null : e.guests),
    },
    services: { input: ms.trigger, error: 'err-services', check: () => (ms.values().length ? null : e.services) },
    other: { input: other, error: 'err-other', check: () => (!other.required || other.value.trim() ? null : e.other) },
    name: { input: name, error: 'err-name', check: () => (/\p{L}.*\p{L}/u.test(name.value.trim()) ? null : e.name) },
    phone: { input: phone, error: 'err-phone', check: () => (normalizePhone(phone.value) ? null : e.phone) },
    email: {
      input: email,
      error: 'err-email',
      check: () => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) && !email.validity.typeMismatch ? null : e.email),
    },
    consent: { input: consent, error: 'err-consent', check: () => (consent.checked ? null : e.consent) },
  };

  const showError = (rule: Rule, message: string | null) => {
    const box = document.getElementById(rule.error)!;
    box.hidden = !message;
    box.querySelector('span')!.textContent = message ?? '';
    if (message) rule.input.setAttribute('aria-invalid', 'true');
    else rule.input.removeAttribute('aria-invalid');
  };

  const validate = (keys = Object.keys(rules)) => {
    const failed: Rule[] = [];
    for (const key of keys) {
      const rule = rules[key];
      const message = rule.check();
      showError(rule, message);
      if (message) failed.push(rule);
    }
    return failed;
  };

  // Before the first attempt, check a field once the visitor leaves it; afterwards, keep errors live.
  let attempted = false;
  const keyFor = (el: EventTarget | null) => Object.keys(rules).find((k) => rules[k].input === el || (k === 'services' && el instanceof HTMLInputElement && el.name === 'services'));
  const revalidate = () => {
    const failed = validate();
    summary.hidden = failed.length === 0;
  };
  form.addEventListener('change', (ev) => {
    if (attempted) return revalidate();
    const key = keyFor(ev.target);
    if (key && key !== 'services' && key !== 'consent') validate(key === 'start' ? ['start', 'end'] : [key]);
  });
  form.addEventListener('input', () => attempted && revalidate());
  form.addEventListener('ms:change', () => attempted && revalidate());

  /* ───────── Submit ───────── */
  form.noValidate = true;
  form.querySelectorAll<HTMLButtonElement>('[data-submit]').forEach((b) => (b.type = 'submit'));

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const via = (ev.submitter as HTMLButtonElement | null)?.value === 'email' ? 'email' : 'whatsapp';
    status.textContent = '';
    attempted = true;

    const failed = validate();
    if (failed.length) {
      summary.querySelector('span')!.textContent = e.summary;
      summary.hidden = false;
      failed[0].input.focus();
      return;
    }
    summary.hidden = true;

    const data = {
      name: oneLine(name.value),
      destination: oneLine(destination.value),
      start: start.value,
      end: end.value,
      guests: guests.value.trim(),
      services: ms.values().map((v) => (v === copy.services.other && other.value.trim() ? `${v} (${oneLine(other.value)})` : v)),
      details: details.value.trim(),
      email: email.value.trim(),
      phone: normalizePhone(phone.value)!,
      preference: (form.querySelector<HTMLInputElement>('input[name="preference"]:checked')?.value ?? 'whatsapp') as 'whatsapp' | 'email',
    };
    const text = buildMessage(data, copy);

    if (via === 'whatsapp') {
      if (!site.contact.whatsappNumber) return showFailure(e.noWhatsapp);
      const url = whatsappLink(text);
      const win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url; // pop-up blocked: open in this tab instead
      status.textContent = copy.status.whatsapp;
    } else {
      const to = site.contact.email;
      if (!to) return showFailure(e.noEmail);
      const subject = `${copy.message.emailSubject}${data.name}`;
      const body = text.replace(/\r?\n/g, '\r\n');
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = copy.status.email;
    }
  });

  function showFailure(message: string) {
    summary.querySelector('span')!.textContent = message;
    summary.hidden = false;
  }
}

/* ───────── Multi-select (disclosure button + checkbox group) ───────── */
function initMultiSelect(form: HTMLFormElement, copy: Copy, onChange: (selected: string[]) => void) {
  const root = form.querySelector<HTMLElement>('[data-ms]')!;
  const trigger = root.querySelector<HTMLButtonElement>('[data-ms-trigger]')!;
  const panel = root.querySelector<HTMLElement>('[data-ms-panel]')!;
  const valueEl = root.querySelector<HTMLElement>('[data-ms-value]')!;
  const chips = root.querySelector<HTMLElement>('[data-ms-chips]')!;
  const chipTpl = root.querySelector<HTMLTemplateElement>('[data-ms-chip]')!;
  const options = [...root.querySelectorAll<HTMLInputElement>('[data-ms-option]')];
  const done = root.querySelector<HTMLButtonElement>('[data-ms-done]')!;

  const values = () => options.filter((o) => o.checked).map((o) => o.value);
  const isOpen = () => root.classList.contains('is-open');

  const setOpen = (open: boolean, focusTrigger = false) => {
    root.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    if (!open && focusTrigger) trigger.focus();
  };

  const render = () => {
    const selected = values();
    valueEl.textContent =
      selected.length === 0 ? copy.services.placeholder : selected.length === 1 ? selected[0] : `${selected.length} ${copy.services.selected}`;
    valueEl.classList.toggle('is-placeholder', selected.length === 0);
    chips.replaceChildren(
      ...selected.map((value) => {
        const li = chipTpl.content.firstElementChild!.cloneNode(true) as HTMLElement;
        const btn = li.querySelector('button')!;
        btn.querySelector('.ms__chip-text')!.textContent = value;
        btn.setAttribute('aria-label', `${copy.services.remove} ${value}`);
        btn.dataset.value = value;
        return li;
      }),
    );
    onChange(selected);
    form.dispatchEvent(new Event('ms:change'));
  };

  const focusOption = (index: number) => options[(index + options.length) % options.length].focus();

  trigger.addEventListener('click', () => {
    setOpen(!isOpen());
  });
  trigger.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
      ev.preventDefault();
      setOpen(true);
      const firstChecked = options.findIndex((o) => o.checked);
      focusOption(ev.key === 'ArrowUp' ? -1 : Math.max(firstChecked, 0));
    }
  });
  panel.addEventListener('keydown', (ev) => {
    const index = options.indexOf(document.activeElement as HTMLInputElement);
    if (ev.key === 'Escape') {
      ev.preventDefault();
      setOpen(false, true);
    } else if (index >= 0 && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) {
      ev.preventDefault();
      focusOption(index + (ev.key === 'ArrowDown' ? 1 : -1));
    } else if (index >= 0 && (ev.key === 'Home' || ev.key === 'End')) {
      ev.preventDefault();
      focusOption(ev.key === 'Home' ? 0 : -1);
    } else if (index >= 0 && ev.key === 'Enter') {
      ev.preventDefault(); // Enter on a checkbox would submit the form
      options[index].click();
    }
  });
  trigger.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && isOpen()) setOpen(false);
  });
  done.addEventListener('click', () => setOpen(false, true));
  options.forEach((o) => o.addEventListener('change', render));

  chips.addEventListener('click', (ev) => {
    const btn = (ev.target as Element).closest<HTMLButtonElement>('.ms__chip');
    if (!btn) return;
    const all = [...chips.querySelectorAll<HTMLButtonElement>('.ms__chip')];
    const at = all.indexOf(btn);
    const option = options.find((o) => o.value === btn.dataset.value);
    if (option) option.checked = false;
    render();
    const rest = [...chips.querySelectorAll<HTMLButtonElement>('.ms__chip')];
    (rest[Math.min(at, rest.length - 1)] ?? trigger).focus();
  });

  // Close on outside click and when focus leaves the control.
  document.addEventListener('pointerdown', (ev) => {
    if (isOpen() && !root.contains(ev.target as Node)) setOpen(false);
  });
  root.addEventListener('focusout', (ev) => {
    const next = ev.relatedTarget as Node | null;
    if (isOpen() && next && !root.contains(next)) setOpen(false);
  });

  render();
  return { trigger, values };
}

/* ───────── Helpers ───────── */
type EnquiryData = {
  name: string;
  destination: string;
  start: string;
  end: string;
  guests: string;
  services: string[];
  details: string;
  email: string;
  phone: string;
  preference: 'whatsapp' | 'email';
};

/** Readable plain-text summary shared by WhatsApp and email. Empty optional fields are left out. */
function buildMessage(d: EnquiryData, copy: Copy): string {
  const m = copy.message;
  const lines: [string, string][] = [
    [m.name, d.name],
    [m.destination, d.destination],
    [m.start, formatDate(d.start)],
    [m.end, formatDate(d.end)],
    [m.guests, d.guests],
    [m.services, d.services.join(', ')],
    [m.details, d.details],
    [m.email, d.email],
    [m.phone, d.phone],
    [m.preference, copy.preference[d.preference]],
  ];
  return [m.greeting, '', ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n');
}

/** Accepts "+971 58 602 02 99", "00971…" or "(+90) 532-…"; returns "+971586020299" or null. */
function normalizePhone(raw: string): string | null {
  const value = raw.trim();
  if (!/^[+0-9\s\-().]+$/.test(value)) return null;
  let digits = value.replace(/[\s\-().]/g, '');
  if (digits.startsWith('00')) digits = `+${digits.slice(2)}`;
  return /^\+[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

function oneLine(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function formatDate(iso: string): string {
  const [y, mo, d] = iso.split('-');
  return y && mo && d ? `${d}.${mo}.${y}` : '';
}

function localISODate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
