import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { features, customFeature } from '../assets/js/data/features.js';
import { tileUrl } from '../assets/js/core/style.js';

test('feature samples reproduce the recorded URLs and evidence states', () => {
    const csv = readFileSync(new URL('../docs/apistyle-olcumler.csv', import.meta.url), 'utf8');
    const measurements = new Map(csv.trim().split('\n').slice(1).map(line => {
        const fields = line.split(',');
        return [fields.at(-1), Number(fields[7])];
    }));
    assert.equal(new Set(features.map(f => f.id)).size, 40);
    assert.equal(features.filter(f => f.observed).length, 36);
    for (const { id, observed, sample } of features) {
        const url = tileUrl('m', 's.t:' + id + '|s.e:a|p.c:#ffff00ff', ...sample);
        assert.ok(measurements.has(url), id);
        assert.equal(measurements.get(url) > 0, observed, id);
    }
});

test('custom IDs are non-negative integers with a canonical representation', () => {
    assert.equal(customFeature('0000').id, '0');
    for (const input of ['', '-1', '12.5', '2e5', '1|p.v:off']) assert.equal(customFeature(input), null);
});
