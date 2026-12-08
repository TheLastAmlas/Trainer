"use strict";

export function parseAnswer(input) {
	if (input === null || input === undefined) return NaN;

	const s = String(input).trim().replace(/\s+/g, "").replace(",", ".");
	const fraction = s.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);

	if (fraction) {
		const d = Number(fraction[2]);
		return d === 0 ? NaN : Number(fraction[1]) / d;
	}

	return s === "" ? NaN : Number(s);
}

export function checkNumeric(input, expected, tolerance = 0.01) {
	const value = parseAnswer(input);
	if (!Number.isFinite(value)) return { ok: false, reason: "not-a-number" };

	const limit = expected === 0 ? tolerance : Math.abs(expected) * tolerance;
	const ok = Math.abs(value - Number(expected)) <= limit;

	return { ok, reason: ok ? "correct" : "wrong", value };
}

export function checkText(input, expected, accepted = []) {
	const norm = s => String(s).trim().toLocaleLowerCase("ru").replace(/\s+/g, " ");
	const ok = [expected, ...accepted].some(v => norm(v) === norm(input));

	return { ok, reason: ok ? "correct" : "wrong" };
}
