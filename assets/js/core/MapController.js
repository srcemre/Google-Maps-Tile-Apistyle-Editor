import { centerTile, tileUrl } from './style.js';

export class MapController {
    constructor({ center, zoom }) {
        this.map = L.map('map', {
            center, zoom, minZoom: 2, maxZoom: 20, zoomControl: false,
            attributionControl: true, fadeAnimation: false
        });
        this.map.attributionControl.setPrefix('<a href="https://leafletjs.com/">Leaflet</a>');
        this.slider = document.getElementById('compare-slider');
        this.compareButton = document.getElementById('compare-btn');
        this.zoomInput = document.getElementById('zoom-level-control');
        this.url = document.getElementById('debug-url');
        this.error = document.getElementById('tile-error');
        this.compareButton.onclick = () => this.compare(!this.reference);
        this.slider.oninput = () => this.clip();
        document.getElementById('zoom-in').onclick = () => this.map.zoomIn();
        document.getElementById('zoom-out').onclick = () => this.map.zoomOut();
        this.zoomInput.oninput = () => this.map.setZoom(this.zoomInput.valueAsNumber, { animate: false });
        this.map.on('move resize', () => this.clip());
        this.map.on('moveend zoomend resize', () => this.syncTile());
    }

    updateLayer(layer, style) {
        if (this.layer === layer && this.style === style) return;
        const previous = this.layer;
        this.layer = layer;
        this.style = style;
        this.error.hidden = true;
        const url = tileUrl(layer, style);
        if (!this.styled) {
            this.styled = L.tileLayer(url, { maxZoom: 20, attribution: 'Google Maps' });
            this.styled.on('tileerror', () => { this.error.hidden = false; });
            this.styled.addTo(this.map);
        } else {
            this.styled.setUrl(url);
        }
        this.compareButton.disabled = !style;
        if (!style) this.compare(false);
        if (this.reference && previous !== layer) this.reference.setUrl(tileUrl(layer, ''));
        this.syncTile();
        this.clip();
    }

    syncTile() {
        const z = this.map.getZoom();
        const { x, y } = centerTile(this.map.project(this.map.getCenter(), z), z);
        this.zoomInput.value = z;
        document.getElementById('zoom-display').textContent = z;
        document.getElementById('tile-coordinates').textContent = 'x ' + x + '  ·  y ' + y + '  ·  z ' + z;
        this.url.value = tileUrl(this.layer, this.style, x, y, z);
    }

    compare(enabled) {
        if (enabled && !this.reference) {
            this.reference = L.tileLayer(tileUrl(this.layer, ''), { maxZoom: 20 }).addTo(this.map);
        } else if (!enabled && this.reference) {
            this.reference.remove();
            this.reference = null;
        }
        this.compareButton.setAttribute('aria-pressed', String(enabled));
        document.getElementById('comparison').hidden = !enabled;
        this.clip();
    }

    clip() {
        if (!this.styled) return;
        const styled = this.styled.getContainer();
        if (!this.reference) {
            styled.style.clipPath = '';
            return;
        }
        // Leaflet translates its pane during a drag. Keep the split in screen space.
        const fraction = this.slider.valueAsNumber / 100;
        const split = fraction * this.map.getSize().x;
        const x = this.map.containerPointToLayerPoint([split, 0]).x;
        this.slider.parentElement.style.setProperty('--split', split + 'px');
        // Layer containers have zero intrinsic width. Clip both for transparent overlays.
        this.reference.getContainer().style.clipPath = 'inset(-10000px ' + (-x) + 'px -10000px -10000px)';
        styled.style.clipPath = 'inset(-10000px -10000px -10000px ' + x + 'px)';
    }

    showSample([x, y, z]) {
        const center = this.map.unproject([(x + 0.5) * 256, (y + 0.5) * 256], z);
        this.map.setView(center, z, { animate: false });
    }
}
