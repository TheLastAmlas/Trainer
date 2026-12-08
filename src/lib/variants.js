function createOptions(correct, min, max) {
    const options = new Set([String(correct)]);
    while (options.size < 4) {
        const candidate = Math.floor(Math.random() * (max - min + 1)) + min;
        options.add(String(candidate));
    }
    return [...options].sort(() => Math.random() - 0.5);
}

function formatSigned(value) {
    return value < 0 ? `− ${Math.abs(value)}` : `+ ${value}`;
}

function formatPolynomial(a, b, c) {
    const terms = [`${a === 1 ? "" : a === -1 ? "−" : a}x²`];
    if (b !== 0) terms.push(`${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x`);
    if (c !== 0) terms.push(`${c < 0 ? "−" : "+"} ${Math.abs(c)}`);
    return terms.join(" ");
}

function makeId() {
    return `variant-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createLinearVariant(template) {
    const a = Math.floor(Math.random() * 9) + 2;
    const root = Math.floor(Math.random() * 21) - 10;
    const b = -a * root;

    return {
        ...template,
        id: makeId(),
        level: 1,
        topic: "Линейные уравнения",
        displayNumber: "Случайный вариант",
        title: "Линейное уравнение",
        statement: `Решите уравнение: ${a}x ${formatSigned(b)} = 0.`,
        answer: { ...template.answer, type: "number", value: root, tolerance: 0.001 },
        hint: "Перенесите свободный член в правую часть и разделите обе части уравнения на коэффициент при x.",
        solution: `${a}x ${formatSigned(b)} = 0; ${a}x = ${-b}; x = ${root}.`,
        interface: {
            ...template.interface,
            type: "radio",
            label: "Выберите правильный ответ:",
            options: createOptions(root, root - 5, root + 5)
        },
        hintMedia: undefined,
        solutionMedia: undefined,
        variantData: { a, b, expectedRoot: root }
    };
}

export function createQuadraticVariant(template) {
    const level = Math.random() < 0.5 ? 2 : 3;
    const a = level === 2 ? 1 : Math.floor(Math.random() * 4) + 2;
    let firstRoot = Math.floor(Math.random() * 17) - 8;
    let secondRoot = Math.floor(Math.random() * 17) - 8;
    while (firstRoot === secondRoot) {
        secondRoot = Math.floor(Math.random() * 17) - 8;
    }

    const smallerRoot = Math.min(firstRoot, secondRoot);
    const largerRoot = Math.max(firstRoot, secondRoot);
    const b = -a * (firstRoot + secondRoot);
    const c = a * firstRoot * secondRoot;
    const discriminant = b * b - 4 * a * c;
    const equation = formatPolynomial(a, b, c);
    const options = createOptions(smallerRoot, smallerRoot - 5, largerRoot + 5);

    return {
        ...template,
        id: makeId(),
        level,
        topic: "Квадратные уравнения",
        displayNumber: "Случайный вариант",
        title: "Квадратное уравнение",
        statement: `Решите уравнение: ${equation} = 0. Выберите меньший корень.`,
        answer: { ...template.answer, type: "number", value: smallerRoot, tolerance: 0.001 },
        hint: "Вычислите дискриминант по формуле D = b² − 4ac. Затем найдите корни по формуле x = (−b ± √D) / 2a и выберите меньший.",
        solution: `${equation} = 0; a = ${a}, b = ${b}, c = ${c}. Дискриминант: D = ${b}² − 4 · ${a} · ${c} = ${discriminant}. Корни уравнения: x₁ = ${smallerRoot}, x₂ = ${largerRoot}. Меньший корень: x = ${smallerRoot}.`,
        interface: {
            ...template.interface,
            type: "radio",
            label: "Выберите меньший корень:",
            options
        },
        hintMedia: undefined,
        solutionMedia: undefined,
        variantData: { a, b, c, discriminant, roots: [smallerRoot, largerRoot] }
    };
}
