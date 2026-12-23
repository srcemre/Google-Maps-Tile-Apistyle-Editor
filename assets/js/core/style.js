// Decode once so the map, rule editor and URL field all read the same tokens.
export function parseStyle(value) {
    let text = value.trim();
    if (text.includes('%')) {
        try {
            text = decodeURIComponent(text);
        } catch {
            // A literal percent in a hand-written rule is valid input for the URL builder.
        }
    }
    return text.split(',').map(rule => rule.split('|').map(s => s.trim()).filter(Boolean).join('|')).filter(Boolean);
}

export function readRule(rule = '') {
    const parts = {};
    for (const token of rule.split('|')) {
        const colon = token.indexOf(':');
        if (colon > 0) parts[token.slice(0, colon)] = token.slice(colon + 1);
    }
    return { feature: parts['s.t'] ?? '0', element: parts['s.e'] ?? 'a', parts };
}

export function findRule(rules, feature, element) {
    return rules.findLastIndex(rule => {
        const current = readRule(rule);
        return current.feature === feature && current.element === element;
    });
}

// Keep original order, including unknown stylers pasted into the raw editor.
// A blank value removes the corresponding property. An omitted key is untouched.
export function editRule(original, feature, element, values) {
    const pending = new Map(Object.entries(values));
    const tokens = original ? original.split('|') : ['s.t:' + feature, 's.e:' + element];
    const updated = [];
    for (const token of tokens) {
        const key = token.split(':', 1)[0];
        if (!pending.has(key)) {
            updated.push(token);
        } else {
            const value = pending.get(key);
            if (value !== '') updated.push(key + ':' + value);
            pending.delete(key);
        }
    }
    for (const [key, value] of pending) {
        if (value !== '') updated.push(key + ':' + value);
    }
    return updated.some(token => token.startsWith('p.')) ? updated.join('|') : '';
}

// Tile colors put opacity first. HTML color pickers only accept the RGB part.
export function parseColor(input) {
    const hex = input.trim().replace(/^(#|0x)/i, '');
    if (!/^(?:[a-f\d]{6}|[a-f\d]{8})$/i.test(hex)) return null;
    const alpha = hex.slice(0, -6);
    const rgb = '#' + hex.slice(-6);
    return { api: '#' + hex, rgb, alpha, css: rgb + alpha };
}

export function tileUrl(layer, style, x = '{x}', y = '{y}', z = '{z}') {
    const base = 'https://mt0.google.com/vt/lyrs=' + layer + '&x=' + x + '&y=' + y + '&z=' + z;
    return style ? base + '&apistyle=' + encodeURIComponent(style) : base;
}

export function centerTile({ x, y }, z) {
    const width = 2 ** z;
    return {
        x: ((Math.floor(x / 256) % width) + width) % width,
        y: Math.max(0, Math.min(width - 1, Math.floor(y / 256))),
        z
    };
}
