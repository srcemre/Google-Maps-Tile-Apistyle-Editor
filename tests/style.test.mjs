import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseStyle, readRule, findRule, editRule, parseColor, centerTile, tileUrl } from '../assets/js/core/style.js';

test('raw and encoded styles share rules and encode the URL once', () => {
    const style = 's.t:3|s.e:g|p.c:#ffff00ff,s.t:0|s.e:l|p.v:off';
    const rules = parseStyle(encodeURIComponent(style));
    assert.deepEqual(rules, parseStyle('  ' + style.replace(',', ',\n ') + ', '));
    const url = tileUrl('y', rules.join(','), 4, 5, 6);
    assert.equal(url, 'https://mt0.google.com/vt/lyrs=y&x=4&y=5&z=6&apistyle=' + encodeURIComponent(style));
    assert.equal(tileUrl('m', ''), 'https://mt0.google.com/vt/lyrs=m&x={x}&y={y}&z={z}');
    assert.deepEqual(parseStyle('p.x:5%'), ['p.x:5%']);
});

test('matches exact selectors, allowing omitted all and independent duplicate rules', () => {
    const rules = parseStyle('s.t:33|p.c:#334455,s.t:3|s.e:g|p.l:11,s.t:3|p.s:-3,s.t:3|s.e:a|p.g:2');
    assert.equal(findRule(rules, '3', 'a'), 3);
    assert.equal(findRule(rules, '33', 'a'), 0);
    assert.equal(findRule(rules, '3', 'g.f'), -1);
    assert.equal(readRule('s.e:l|p.v:off').feature, '0');
});

test('edits, clears and appends stylers without dropping custom tokens', () => {
    const rule = 's.t:6|p.custom:keep:this|p.l:0|p.c:#ff123456|p.v:s';
    assert.equal(editRule(rule, '6', 'a', {'p.c':'', 'p.v':'simplified', 'p.g':'2','p.il':'false'}),
        's.t:6|p.custom:keep:this|p.l:0|p.v:simplified|p.g:2|p.il:false');
    assert.equal(editRule('', '1297', 'g.f', {'p.w':'0', 'p.c':'#ea7700'}), 's.t:1297|s.e:g.f|p.w:0|p.c:#ea7700');
    assert.equal(editRule('s.t:0|s.e:l|p.v:off','0','l',{'p.v':''}), '');
});

test('ARGB preserves zero and fractional opacity and converts to CSS', () => {
    assert.deepEqual(parseColor('0x80112233'), {api:'#80112233',rgb:'#112233',alpha:'80',css:'#11223380'});
    assert.equal(parseColor('#00ff00ff').css, '#ff00ff00');
    assert.equal(parseColor('123456').api, '#123456');
    assert.equal(parseColor('#12zz00'), null);
});

test('center tile wraps antimeridian and clips polar overflow', () => {
    assert.deepEqual(centerTile({x:-1,y:1024},2),{x:3,y:3,z:2});
    assert.deepEqual(centerTile({x:1025,y:-1},2),{x:0,y:0,z:2});
    assert.deepEqual(centerTile({x:550,y:340},5),{x:2,y:1,z:5});
});
