import assert from "node:assert/strict";
import { afterEach, test, vi } from "vitest";
import { addDays, CALENDAR_FLIP_LABELS, CALENDAR_FLIPS, compareDays, FLIP_KEYFRAMES, flipCalendar, nextDay, previousDay, type CalendarFlip, type FlipDate } from "../src/animate.ts";

test("the next day crosses a month, a year, a leap day and a century that is not a leap year", () => {
  assert.deepEqual(nextDay({ year: 2026, month: 1, day: 31 }), { year: 2026, month: 2, day: 1 });
  assert.deepEqual(nextDay({ year: 2026, month: 12, day: 31 }), { year: 2027, month: 1, day: 1 });
  assert.deepEqual(nextDay({ year: 2024, month: 2, day: 28 }), { year: 2024, month: 2, day: 29 });
  assert.deepEqual(nextDay({ year: 2024, month: 2, day: 29 }), { year: 2024, month: 3, day: 1 });
  assert.deepEqual(nextDay({ year: 2026, month: 2, day: 28 }), { year: 2026, month: 3, day: 1 });
  assert.deepEqual(nextDay({ year: 2100, month: 2, day: 28 }), { year: 2100, month: 3, day: 1 });
  assert.deepEqual(nextDay({ year: 2000, month: 2, day: 28 }), { year: 2000, month: 2, day: 29 });
});

test("the day before crosses the same edges backwards", () => {
  assert.deepEqual(previousDay({ year: 2027, month: 1, day: 1 }), { year: 2026, month: 12, day: 31 });
  assert.deepEqual(previousDay({ year: 2026, month: 3, day: 1 }), { year: 2026, month: 2, day: 28 });
  assert.deepEqual(previousDay({ year: 2024, month: 3, day: 1 }), { year: 2024, month: 2, day: 29 });
  assert.deepEqual(previousDay({ year: 2026, month: 5, day: 1 }), { year: 2026, month: 4, day: 30 });
  assert.deepEqual(previousDay({ year: 50, month: 1, day: 1 }), { year: 49, month: 12, day: 31 });
});

test("a step forward then back lands where it began, for every day of a leap year and its neighbours", () => {
  let date = { year: 2023, month: 12, day: 31 };
  for (let i = 0; i < 366 + 365 + 365; i += 1) {
    const next = nextDay(date);
    assert.deepEqual(previousDay(next), date);
    assert.equal(compareDays(date, next), 1);
    assert.equal(compareDays(next, date), -1);
    date = next;
  }
  assert.deepEqual(date, { year: 2026, month: 12, day: 31 });
});

test("addDays and compareDays", () => {
  assert.deepEqual(addDays({ year: 2026, month: 1, day: 31 }, 30), { year: 2026, month: 3, day: 2 });
  assert.deepEqual(addDays({ year: 2026, month: 3, day: 2 }, -30), { year: 2026, month: 1, day: 31 });
  assert.deepEqual(addDays({ year: 2026, month: 3, day: 2 }, 0), { year: 2026, month: 3, day: 2 });
  assert.equal(compareDays({ year: 2026, month: 3, day: 2 }, { year: 2026, month: 3, day: 2 }), 0);
  assert.equal(compareDays({ year: 2026, month: 12, day: 31 }, { year: 2027, month: 1, day: 1 }), 1);
});

test("each of the four ways has keyframes, a name in both languages, and starts and ends where it should", () => {
  assert.deepEqual([...CALENDAR_FLIPS], ["tear-down", "fly-up", "rip-corner", "flip-down"]);
  for (const name of CALENDAR_FLIPS) {
    const look = FLIP_KEYFRAMES[name];
    assert.ok(look.frames.length >= 3, name);
    assert.match(String(look.frames[0]!.transform), /(translate\(0,0\)|rotateX\(0deg\))/, `${name} starts on the pad`);
    assert.ok(Number(look.frames.at(-1)!.opacity) <= 0.9, `${name} ends leaving`);
    assert.match(CALENDAR_FLIP_LABELS[name].en, /\w/);
    assert.match(CALENDAR_FLIP_LABELS[name].ja, /[぀-ヿ一-鿿]/);
  }
});

const first = { year: 2026, month: 12, day: 31 };
const second = nextDay(first);
const render = ({ day }: FlipDate) => `<svg aria-label="${day}"></svg>`;

afterEach(() => vi.unstubAllGlobals());

function animationHost() {
  const finishAnimations: (() => void)[] = [];
  const animate = vi.fn((_frames: Keyframe[], _options: KeyframeAnimationOptions) => {
    let finish!: () => void;
    let cancel!: () => void;
    const finished = new Promise<void>((resolve, reject) => {
      finish = resolve;
      cancel = () => reject(new Error("Cancelled"));
    });
    finishAnimations.push(finish);
    return { finished, cancel };
  });
  const createElement = () => ({ dataset: {}, style: {}, innerHTML: "", setAttribute: vi.fn(), animate });
  type Layer = ReturnType<typeof createElement>;
  const host = {
    innerHTML: render(first),
    style: { position: "", perspective: "120px" },
    animate,
    ownerDocument: { createElement },
    replaceChildren: vi.fn<(base: Layer, sheet: Layer) => void>(),
  };
  vi.stubGlobal("getComputedStyle", () => ({ position: host.style.position || "static" }));
  return { host, element: host as unknown as HTMLElement, finishAnimations, animate };
}

test("a same-day turn, reduced motion or missing Web Animations draws immediately", async () => {
  const { host, element, animate } = animationHost();
  const matchMedia = vi.fn(() => ({ matches: true }));
  vi.stubGlobal("matchMedia", matchMedia);
  assert.equal(await flipCalendar(element, { render, from: first, to: first, motion: "always" }), first);
  assert.equal(host.innerHTML, render(first));
  assert.equal(await flipCalendar(element, { render, from: first, to: second }), second);
  assert.equal(host.innerHTML, render(second));
  assert.deepEqual(matchMedia.mock.calls, [["(prefers-reduced-motion: reduce)"]]);

  const withoutAnimation = { innerHTML: render(first) };
  await flipCalendar(withoutAnimation as HTMLElement, { render, from: first, to: second, motion: "always" });
  assert.equal(withoutAnimation.innerHTML, render(second));
  assert.equal(animate.mock.calls.length, 0);
  assert.equal(host.replaceChildren.mock.calls.length, 0);
});

test("a turn exposes the destination while moving and restores the original positioning on finish", async () => {
  const { host, element, finishAnimations, animate } = animationHost();
  const turning = flipCalendar(element, { render, from: first, to: second, animation: "flip-down", duration: 240, motion: "always" });
  const [[base, sheet]] = host.replaceChildren.mock.calls;
  assert.equal(base.innerHTML, render(second));
  assert.equal(sheet.innerHTML, render(first));
  assert.deepEqual(sheet.setAttribute.mock.calls, [["aria-hidden", "true"]]);
  assert.equal(base.setAttribute.mock.calls.length, 0);
  assert.equal(host.style.position, "relative");
  assert.equal(host.style.perspective, "900px");
  assert.equal(animate.mock.calls[0]?.[1].duration, 240);
  assert.equal(animate.mock.calls[0]?.[1].direction, "normal");

  finishAnimations[0]();
  assert.equal(await turning, second);
  assert.equal(host.innerHTML, render(second));
  assert.deepEqual(host.style, { position: "", perspective: "120px" });
});

test("a backward turn cancels a pending forward turn without overwriting the new destination", async () => {
  const { host, element, finishAnimations, animate } = animationHost();
  host.style.position = "absolute";
  const forward = flipCalendar(element, { render, from: first, to: second });
  const back = flipCalendar(element, { render, from: second, to: first });
  const [base, sheet] = host.replaceChildren.mock.calls[1];
  assert.equal(base.innerHTML, render(second));
  assert.deepEqual(base.setAttribute.mock.calls, [["aria-hidden", "true"]]);
  assert.equal(sheet.innerHTML, render(first));
  assert.equal(sheet.setAttribute.mock.calls.length, 0);
  assert.equal(animate.mock.calls[1]?.[1].direction, "reverse");
  assert.equal(await forward, second);
  assert.equal(host.innerHTML, render(second));

  finishAnimations[1]();
  assert.equal(await back, first);
  assert.equal(host.innerHTML, render(first));
  assert.deepEqual(host.style, { position: "absolute", perspective: "120px" });
});

test("an unknown flip or a failed render or animation setup leaves the existing drawing intact", async () => {
  const { host, element, animate } = animationHost();
  const options = { render, from: first, to: second };
  await assert.rejects(flipCalendar(element, { ...options, animation: "toString" as CalendarFlip }), /unknown flip/);
  const error = new Error("The destination could not be drawn");
  await assert.rejects(flipCalendar(element, { ...options, render: () => { throw error; } }), error);
  const animationError = new Error("The animation could not start");
  animate.mockImplementationOnce(() => { throw animationError; });
  await assert.rejects(flipCalendar(element, options), animationError);
  assert.equal(host.innerHTML, render(first));
  assert.deepEqual(host.style, { position: "", perspective: "120px" });
  assert.equal(host.replaceChildren.mock.calls.length, 0);
});

test("a day past the end of its month or year counts on, as the calendar does", () => {
  assert.deepEqual(addDays({ year: 2026, month: 12, day: 32 }, 0), { year: 2027, month: 1, day: 1 });
  assert.deepEqual(addDays({ year: 2026, month: 13, day: 1 }, 0), { year: 2027, month: 1, day: 1 });
  assert.deepEqual(addDays({ year: 2027, month: 2, day: 29 }, 0), { year: 2027, month: 3, day: 1 });
});
