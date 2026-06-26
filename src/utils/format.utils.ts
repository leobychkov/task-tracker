/**
 * Переводит минуты в часы и минуты
 * @param totalMinutes
 */
export function minutesToHours(totalMinutes: number): {hours: number, minutes: number} {
	const hours = Math.floor(totalMinutes / 60);
	const minutes = Math.floor(totalMinutes % 60);

	return {
		hours,
		minutes
	};
}

/**
 * Возвращает нужное склонение слова для числа
 * @param value Значение, для которого нужно склонение слова
 * @param words Массив из трёх форм слова
 * @param words[0] Слово для единственного числа
 * @param words[2] Слово для 11-14
 * @param words[3] Слово для множественного числа
 *
 * @example pluralForm(1, ["проект", "проекта", "проектов"]) -> "проект"
 * @example pluralForm(3, ["проект", "проекта", "проектов"]) -> "проекта"
 * @example pluralForm(6, ["проект", "проекта", "проектов"]) -> "проектов"
 */
export function pluralForm(value: number, words: [string, string, string]) {
	const absValue = Math.abs(value);

	if (absValue % 100 >= 11 && absValue % 100 <= 14) {
		return words[2];
	}

	switch (absValue % 10) {
		case 1:
			return words[0];
		case 2:
		case 3:
		case 4:
			return words[1];
		default:
			return words[2];
	}
}