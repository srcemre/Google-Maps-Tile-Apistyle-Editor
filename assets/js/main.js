import { MapController } from './core/MapController.js';
import { EditorController } from './ui/EditorController.js';
import { presets } from './data/presets.js';
import { parseStyle, tileUrl, findRule, readRule, parseColor } from './core/style.js';

const byId = id => document.getElementById(id);
const layer = byId('layer-select');
const code = byId('apistyle-input');
const tabs = document.querySelectorAll('[data-tab]');
const views = { presets: byId('presets'), editor: byId('visual-editor-panel'), lab: byId('lab'), code: byId('code') };
const map = new MapController({ center: [37.7749, -122.4194], zoom: 13 });
let activeTab = 'presets';
let rules = [];
let styleLayer = 'm';
let savedView;
let sample;
let testStyle;
const editor = new EditorController(applyRules, (feature, rule) => {
    sample = feature.sample;
    testStyle = rule;
    map.updateLayer(layer.value, rule);
});

function applyRules(next) {
    rules = next;
    code.value = rules.join(',');
    editor.setRules(rules);
    map.updateLayer(styleLayer, code.value);
    syncPreset();
}

function syncPreset() {
    const current = presets.find(p => p.layer === styleLayer && p.rules.join(',') === rules.join(','));
    for (const btn of document.querySelectorAll('.preset-btn')) {
        btn.setAttribute('aria-pressed', String(btn.dataset.preset === current?.id));
    }
    for (const palette of document.querySelectorAll('.palette')) {
        palette.hidden = palette.dataset.owner !== current?.id;
    }
    byId('active-style').textContent = current?.name ?? (rules.length ? 'Custom style' : 'Original map');
    byId('rule-count').textContent = rules.length + (rules.length === 1 ? ' rule' : ' rules');
}

function selectTab(tab) {
    if (tab === activeTab) return;
    if (activeTab === 'code' && code.value !== rules.join(',')) applyRules(parseStyle(code.value));
    if (activeTab === 'lab') {
        layer.value = styleLayer;
        map.compare(false);
        map.map.setView(savedView.center, savedView.zoom, { animate: false });
        map.updateLayer(styleLayer, rules.join(','));
        if (savedView.compare) map.compare(true);
    }
    activeTab = tab;
    for (const btn of tabs) btn.setAttribute('aria-pressed', String(btn.dataset.tab === tab));
    for (const [name, view] of Object.entries(views)) view.hidden = name !== tab;
    document.querySelector('.scroll').scrollTop = 0;
    byId('edit-style').hidden = tab === 'editor' || tab === 'lab';
    if (tab === 'lab') {
        savedView = { center: map.map.getCenter(), zoom: map.map.getZoom(), compare: !!map.reference };
        layer.value = 'm';
        editor.previewTest();
        map.compare(true);
    }
}

for (const btn of tabs) btn.onclick = () => selectTab(btn.dataset.tab);
byId('edit-style').onclick = () => selectTab('editor');
byId('edit-test').onclick = () => {
    selectTab('editor');
    editor.select(byId('lab-feature').value);
};
byId('sample').onclick = () => {
    layer.value = 'm';
    map.updateLayer('m', testStyle);
    map.showSample(sample);
    closeMenu();
};

layer.onchange = () => {
    if (activeTab === 'lab') {
        map.updateLayer(layer.value, testStyle);
        return;
    }
    styleLayer = layer.value;
    map.updateLayer(styleLayer, rules.join(','));
    syncPreset();
};
byId('apply-style-btn').onclick = () => {
    applyRules(parseStyle(code.value));
    closeMenu();
};
byId('reset-style-btn').onclick = () => {
    if (activeTab === 'lab') selectTab('presets');
    layer.value = styleLayer = 'm';
    applyRules([]);
};

function usePreset(preset) {
    layer.value = styleLayer = preset.layer;
    applyRules(preset.rules);
    closeMenu();
}

for (const preset of presets) {
    const button = document.createElement('button');
    button.className = 'preset-btn';
    button.dataset.preset = preset.id;
    const image = new Image();
    image.alt = '';
    image.loading = 'lazy';
    const thumbnail = preset.example?.tile ?? [2621, 6331, 14];
    image.src = tileUrl(preset.layer, preset.rules.join(','), ...thumbnail);
    const label = document.createElement('span');
    const description = document.createElement('small');
    description.textContent = preset.description;
    label.append(preset.name, description);
    button.append(image, label);
    button.onclick = () => usePreset(preset);
    const section = ['cyberpunk', 'hologram', 'midnight'].includes(preset.id) ? 'scifi' : 'gaming';
    const list = byId('preset-list-' + section);
    list.append(button);
    if (preset.example) addExample(preset, button, list);
}

function addExample(preset, button, list) {
    button.classList.add('featured');
    const { city, center, zoom } = preset.example;
    const explore = document.createElement('button');
    explore.className = 'explore';
    explore.textContent = 'Explore ' + city + ' ↗';
    explore.onclick = () => {
        map.map.setView(center, zoom, { animate: false });
        usePreset(preset);
    };

    const palette = document.createElement('div');
    palette.className = 'palette';
    palette.dataset.owner = preset.id;
    for (const [name, feature, element] of preset.palette) {
        const index = findRule(preset.rules, feature, element);
        const { parts } = readRule(preset.rules[index]);
        const chip = document.createElement('button');
        chip.style.setProperty('--paint', parseColor(parts['p.c']).css);
        chip.textContent = name;
        chip.setAttribute('aria-label', 'Edit ' + name.toLowerCase() + ' color');
        chip.onclick = () => {
            selectTab('editor');
            editor.select(feature, element, index);
        };
        palette.append(chip);
    }
    list.append(explore, palette);
}

for (const btn of document.querySelectorAll('[data-copy]')) {
    const text = btn.textContent;
    btn.onclick = async () => {
        const area = byId(btn.dataset.copy);
        try {
            await navigator.clipboard.writeText(area.value);
            btn.textContent = 'Copied';
        } catch {
            area.select();
            btn.textContent = 'Press Ctrl/Cmd+C';
        }
        setTimeout(() => { btn.textContent = text; }, 1600);
    };
}
byId('debug-url').onclick = event => event.target.select();

const sidebar = byId('control-panel');
function closeMenu() {
    sidebar.classList.remove('open');
    byId('guide').open = false;
}
byId('toggle-menu-btn').onclick = () => sidebar.classList.add('open');
byId('close-menu-btn').onclick = closeMenu;
document.addEventListener('click', event => {
    if (!event.target.closest('#guide summary')) byId('guide').open = false;
});
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (byId('guide').open) byId('guide').open = false;
    else closeMenu();
});

applyRules([]);
