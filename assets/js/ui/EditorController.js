import { parseColor, editRule, readRule, findRule } from '../core/style.js';
import { features, elements, customFeature } from '../data/features.js';

const byId = id => document.getElementById(id);

export class EditorController {
    constructor(onChange, onTest) {
        this.onChange = onChange;
        this.onTest = onTest;
        this.rules = [];
        this.catalog = new Map(features.map(feature => [feature.id, feature]));
        this.form = byId('rule-form');
        this.feature = byId('feature-select');
        this.element = byId('element-select');
        this.test = byId('lab-feature');
        this.name = byId('feature-rename-input');
        this.color = byId('styler-color-text');
        this.picker = byId('styler-color');
        this.populateFeatures();
        for (const [id, name] of Object.entries(elements)) this.element.add(new Option(name + ' · ' + id, id));
        this.feature.value = this.test.value = '1297';
        this.feature.onchange = this.element.onchange = () => this.load();
        this.form.onsubmit = event => {
            event.preventDefault();
            this.save();
        };
        byId('delete-rule').onclick = () => this.change('');
        this.form.oninput = () => {
            byId('rule-status').textContent = '';
            byId('styler-hue').setCustomValidity('');
            this.preview();
        };
        this.picker.oninput = () => {
            const alpha = parseColor(this.color.value)?.alpha || '';
            this.color.value = '#' + alpha + this.picker.value.slice(1);
        };
        byId('clear-color').onclick = () => {
            this.color.value = '';
            this.preview();
        };
        this.test.onchange = () => this.previewTest();
        byId('custom-form').onsubmit = event => {
            event.preventDefault();
            const field = byId('custom-feature-id');
            const feature = customFeature(field.value);
            if (!feature) return;
            this.register(feature);
            this.test.value = feature.id;
            this.previewTest();
        };
        this.name.oninput = () => {
            const feature = this.catalog.get(this.test.value);
            if (feature.group !== 'Custom') return;
            feature.name = this.name.value.trim() || 'Custom ' + feature.id;
            this.populateFeatures();
            this.renderRules();
        };
    }

    register(feature) {
        if (!this.catalog.has(feature.id)) {
            this.catalog.set(feature.id, feature);
            this.populateFeatures();
        }
    }

    populateFeatures() {
        for (const select of [this.feature, this.test]) {
            const selected = select.value;
            select.replaceChildren();
            const groups = new Map();
            for (const { id, name, group } of this.catalog.values()) {
                if (!groups.has(group)) {
                    const section = document.createElement('optgroup');
                    section.label = group;
                    groups.set(group, section);
                    select.append(section);
                }
                groups.get(group).append(new Option(name + ' · ' + id, id));
            }
            if (selected) select.value = selected;
        }
    }

    setRules(rules) {
        this.rules = rules;
        for (const rule of rules) {
            const id = readRule(rule).feature;
            if (!this.catalog.has(id)) {
                const custom = customFeature(id);
                if (custom && id === custom.id) this.register(custom);
            }
        }
        this.load();
        this.renderRules();
    }

    previewTest() {
        const feature = this.catalog.get(this.test.value);
        byId('lab-hint').textContent = (feature.observed ? 'Observed' : 'Experimental') + ' · ' + feature.description;
        byId('rename').hidden = feature.group !== 'Custom';
        this.name.value = feature.name;
        byId('sample').disabled = !feature.sample;
        byId('lab-link').hidden = !feature.sample;
        byId('lab-link').href = 'docs/tile-experiments.html#feature-' + feature.id;
        const rule = 's.t:' + feature.id + '|s.e:a|p.c:#ffff00ff';
        byId('lab-rule').textContent = rule;
        this.onTest(feature, rule);
    }

    select(feature, element = 'a', index) {
        this.feature.value = feature;
        this.element.value = element;
        this.load(index);
        this.form.closest('.scroll').scrollTop = 0;
    }

    load(index = findRule(this.rules, this.feature.value, this.element.value)) {
        this.index = index;
        const feature = this.catalog.get(this.feature.value);
        byId('feature-description').textContent = feature.description;
        byId('feature-status').textContent = feature.observed ? 'Observed' : 'Experimental';
        byId('feature-link').hidden = !feature.sample;
        byId('feature-link').href = 'docs/tile-experiments.html#feature-' + feature.id;
        const { parts } = readRule(this.rules[index]);
        this.form.reset();
        for (const field of this.form.querySelectorAll('[name]')) {
            field.setCustomValidity('');
            const value = parts[field.name];
            if (value === undefined) continue;
            field.value = field.name === 'p.v' && value === 's' ? 'simplified' : value;
        }
        byId('advanced').open = ['p.g','p.h','p.il'].some(key => key in parts);
        byId('add-rule-btn').textContent = index < 0 ? 'Add rule' : 'Update rule';
        byId('delete-rule').hidden = index < 0;
        byId('rule-status').textContent = '';
        this.preview();
    }

    preview() {
        this.color.setCustomValidity('');
        const color = parseColor(this.color.value);
        if (color) this.picker.value = color.rgb;
        byId('color-preview-box').style.backgroundColor = color?.css || 'transparent';
        byId('sat-val').value = byId('styler-saturation').value;
        byId('light-val').value = byId('styler-lightness').value;
    }

    save() {
        const original = this.rules[this.index];
        const { parts } = readRule(original);
        const values = Object.fromEntries(new FormData(this.form));
        for (const key of ['p.c', 'p.h']) {
            if (!values[key]) continue;
            const color = parseColor(values[key]);
            if (!color || (key === 'p.h' && color.alpha)) {
                const field = this.form.elements.namedItem(key);
                field.setCustomValidity(key === 'p.h' ? 'Use #RRGGBB.' : 'Use #RRGGBB or #AARRGGBB.');
                field.reportValidity();
                return;
            }
            values[key] = color.api;
        }
        for (const key of ['p.s', 'p.l']) {
            if (values[key] === '0' && parts[key] !== '0') values[key] = '';
        }
        const next = editRule(original, this.feature.value, this.element.value, values);
        if (!next) {
            byId('rule-status').textContent = original ? 'Use Remove to clear this rule.' : 'Choose a style property first.';
            return;
        }
        this.change(next);
    }

    change(next) {
        const rules = this.rules.slice();
        const index = this.index < 0 ? rules.length : this.index;
        if (next) rules[index] = next;
        else rules.splice(index, 1);
        this.onChange(rules);
        if (next) this.load(index);
        byId('rule-status').textContent = next ? 'Rule applied.' : 'Rule removed.';
    }

    renderRules() {
        const list = byId('rules');
        list.replaceChildren();
        byId('rules-heading').textContent = 'Active rules · ' + this.rules.length;
        this.rules.forEach((rule, index) => {
            const { feature, element, parts } = readRule(rule);
            const item = this.catalog.get(feature);
            const button = document.createElement('button');
            const label = document.createElement('span');
            const swatch = document.createElement('i');
            const color = parseColor(parts['p.c'] || '');
            if (color) swatch.style.backgroundColor = color.css;
            else swatch.textContent = parts['p.v'] === 'off' ? '×' : '·';
            label.textContent = (item?.name ?? feature) + ' · ' + (elements[element] ?? element);
            button.append(swatch, label);
            if (item && Object.hasOwn(elements, element)) button.onclick = () => this.select(feature, element, index);
            else {
                button.disabled = true;
                label.textContent += ' (edit in Code)';
            }
            list.append(button);
        });
    }
}
