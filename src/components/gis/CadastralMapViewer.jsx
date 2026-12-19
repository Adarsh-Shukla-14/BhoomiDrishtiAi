import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { useLandRecord } from '../../context/LandRecordContext';
import { CADASTRAL_GEOJSON } from '../../services/mockData';
import { calculatePolygonAreaHa, evaluateSpatialAccuracy } from '../../services/spatialService';
import { StatusBadge } from '../common/StatusBadge';
import { useI18n } from '../../services/i18n';
import { 
  Layers, 
  MapPin, 
  Search, 
  Compass, 
  ExternalLink, 
  Maximize2, 
  Info,
  AlertTriangle,
  Ruler,
  ScanLine,
  LocateFixed,
  SplitSquareVertical,
  MousePointer2,
  RotateCcw
} from 'lucide-react';

export function CadastralMapViewer() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const geoJsonLayerRef = useRef(null);
  const measurementLayerRef = useRef(null);
  const subdivisionLayerRef = useRef(null);

  const { records, setSelectedRecordId, openCertificate, setActiveTab } = useLandRecord();
  const { t } = useI18n();

  const [activeLayerType, setActiveLayerType] = useState('satellite'); // 'satellite' | 'streets'
  const [selectedFeature, setSelectedFeature] = useState(CADASTRAL_GEOJSON.features[2]); // Default to 247/3
  const [searchKhasra, setSearchKhasra] = useState('');
  const [activeTool, setActiveTool] = useState('inspect');
  const [measurementPoints, setMeasurementPoints] = useState([]);
  const [gpsPosition, setGpsPosition] = useState(null);
  const [gpsError, setGpsError] = useState('');
  const [showSubdivision, setShowSubdivision] = useState(false);

  // Setup Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Centered around Uruli Kanchan / Shindwane (Pune Haveli)
    const map = L.map(mapContainerRef.current, {
      center: [18.4895, 74.1330],
      zoom: 16,
      zoomControl: true,
      attributionControl: false
    });

    mapInstanceRef.current = map;

    // Tile layers
    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19
    });

    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    });

    if (activeLayerType === 'satellite') {
      satelliteLayer.addTo(map);
    } else {
      streetLayer.addTo(map);
    }

    // Style function for Cadastral Land Parcel Polygons
    const getParcelStyle = (feature) => {
      const isSelected = selectedFeature && selectedFeature.properties.khasra === feature.properties.khasra;
      const status = feature.properties.status;

      if (isSelected) {
        return {
          fillColor: '#f59e0b',
          weight: 3.5,
          opacity: 1,
          color: '#ffffff',
          dashArray: '',
          fillOpacity: 0.55
        };
      }

      if (status === 'disputed') {
        return {
          fillColor: '#ef4444',
          weight: 2.5,
          opacity: 0.9,
          color: '#ef4444',
          dashArray: '6, 4',
          fillOpacity: 0.45
        };
      }

      return {
        fillColor: '#10b981',
        weight: 2,
        opacity: 0.9,
        color: '#059669',
        dashArray: '',
        fillOpacity: 0.35
      };
    };

    // Add Cadastral GeoJSON Layer
    const geoJsonLayer = L.geoJSON(CADASTRAL_GEOJSON, {
      style: getParcelStyle,
      onEachFeature: (feature, layer) => {
        // Label on centroid
        const props = feature.properties;
        layer.bindTooltip(`Khasra ${props.khasra} (${props.registeredAreaHa} Ha)`, {
          permanent: false,
          direction: 'center',
          className: 'cadastral-tooltip'
        });

        layer.on({
          click: () => {
            setSelectedFeature(feature);
            const matchedRec = records.find(r => r.khasraNumber === props.khasra);
            if (matchedRec) {
              setSelectedRecordId(matchedRec.id);
            }
          }
        });
      }
    }).addTo(map);

    geoJsonLayerRef.current = geoJsonLayer;

    return () => {
      map.remove();
      if (mapInstanceRef.current === map) mapInstanceRef.current = null;
    };
  }, [activeLayerType]);

  // Map tools use the same Leaflet instance as the parcel layer.
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return undefined;

    const handleMapClick = (event) => {
      if (!['distance', 'area'].includes(activeTool)) return;
      setMeasurementPoints(points => activeTool === 'distance' && points.length >= 1
        ? [points[0], event.latlng]
        : [...points, event.latlng]);
    };

    map.on('click', handleMapClick);
    return () => map.off('click', handleMapClick);
  }, [activeTool]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (measurementLayerRef.current) measurementLayerRef.current.remove();
    if (measurementPoints.length < 1) return;

    const layer = L.layerGroup();
    measurementPoints.forEach(point => L.circleMarker(point, {
      radius: 5,
      color: '#ffffff',
      weight: 2,
      fillColor: '#2563eb',
      fillOpacity: 1
    }).addTo(layer));
    if (measurementPoints.length > 1) {
      L.polyline(measurementPoints, { color: '#2563eb', weight: 3, dashArray: '8, 6' }).addTo(layer);
    }
    layer.addTo(map);
    measurementLayerRef.current = layer;
  }, [measurementPoints]);

  const chooseTool = (tool) => {
    setActiveTool(tool);
    setMeasurementPoints([]);
    setGpsError('');
    if (tool !== 'subdivide') {
      setShowSubdivision(false);
      subdivisionLayerRef.current?.remove();
    }
  };

  const handleGpsPin = () => {
    if (!navigator.geolocation) {
      setGpsError('GPS is unavailable in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const position = [coords.latitude, coords.longitude];
        setGpsPosition(position);
        setGpsError('');
        mapInstanceRef.current?.setView(position, 18, { animate: true });
      },
      () => setGpsError('Location permission was not granted.')
    );
  };

  const toggleSubdivision = () => {
    const map = mapInstanceRef.current;
    if (!map || !selectedFeature) return;
    if (subdivisionLayerRef.current) subdivisionLayerRef.current.remove();
    if (showSubdivision) {
      setShowSubdivision(false);
      return;
    }
    const bounds = L.geoJSON(selectedFeature).getBounds();
    const splitLatitude = (bounds.getNorth() + bounds.getSouth()) / 2;
    subdivisionLayerRef.current = L.polyline([
      [splitLatitude, bounds.getWest()],
      [splitLatitude, bounds.getEast()]
    ], { color: '#b45309', weight: 3, dashArray: '10, 6' }).addTo(map);
    setShowSubdivision(true);
  };

  // Update styles when selectedFeature changes
  useEffect(() => {
    if (geoJsonLayerRef.current) {
      geoJsonLayerRef.current.eachLayer(layer => {
        if (layer.feature) {
          const isSelected = selectedFeature && selectedFeature.properties.khasra === layer.feature.properties.khasra;
          const status = layer.feature.properties.status;

          if (isSelected) {
            layer.setStyle({
              fillColor: '#f59e0b',
              weight: 3.5,
              opacity: 1,
              color: '#ffffff',
              fillOpacity: 0.6
            });
            layer.bringToFront();
          } else if (status === 'disputed') {
            layer.setStyle({
              fillColor: '#ef4444',
              weight: 2.5,
              opacity: 0.9,
              color: '#ef4444',
              dashArray: '6, 4',
              fillOpacity: 0.45
            });
          } else {
            layer.setStyle({
              fillColor: '#10b981',
              weight: 2,
              opacity: 0.9,
              color: '#059669',
              dashArray: '',
              fillOpacity: 0.35
            });
          }
        }
      });
    }
  }, [selectedFeature]);

  // Zoom to Khasra by search
  const handleSearchKhasra = (e) => {
    e.preventDefault();
    if (!searchKhasra) return;
    const match = CADASTRAL_GEOJSON.features.find(f => 
      f.properties.khasra.toLowerCase().includes(searchKhasra.toLowerCase())
    );
    if (match && mapInstanceRef.current && geoJsonLayerRef.current) {
      setSelectedFeature(match);
      geoJsonLayerRef.current.eachLayer(layer => {
        if (layer.feature && layer.feature.properties.khasra === match.properties.khasra) {
          mapInstanceRef.current.fitBounds(layer.getBounds(), { maxZoom: 18, padding: [50, 50] });
        }
      });
    }
  };

  const currentProps = selectedFeature?.properties || {};
  const spatialEval = selectedFeature 
    ? evaluateSpatialAccuracy(currentProps.registeredAreaHa, selectedFeature)
    : null;
  const measuredDistance = measurementPoints.length === 2
    ? mapInstanceRef.current?.distance(measurementPoints[0], measurementPoints[1])
    : null;
  const measuredArea = measurementPoints.length >= 3
    ? calculatePolygonAreaHa({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[...measurementPoints.map(point => [point.lng, point.lat]), [measurementPoints[0].lng, measurementPoints[0].lat]]] } })
    : null;
  const discrepancyCount = CADASTRAL_GEOJSON.features.filter(feature => !evaluateSpatialAccuracy(feature.properties.registeredAreaHa, feature).isAligned).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <span>{t('gis_title')}</span>
            <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--brand-emerald)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              GeoJSON Vector Layer
            </span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>
            {t('gis_sub')}
          </p>
        </div>

        {/* Search Khasra Form */}
        <form onSubmit={handleSearchKhasra} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={searchKhasra}
              onChange={e => setSearchKhasra(e.target.value)}
              placeholder="Search Khasra (e.g. 247/3, 247/2)..."
              style={{
                padding: '0.4rem 0.75rem 0.4rem 2rem',
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-medium)',
                borderRadius: '6px',
                color: 'var(--text-primary)',
                fontSize: '0.8125rem',
                width: '230px'
              }}
            />
          </div>
          <button type="submit" className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.8125rem' }}>
            Zoom
          </button>
        </form>
      </div>

      <div className="gis-toolbar" aria-label="Spatial analysis tools">
        <div className="gis-tool-group">
          <span className="gis-tool-label">TOOLS</span>
          <button className={`gis-tool-button ${activeTool === 'inspect' ? 'active' : ''}`} onClick={() => chooseTool('inspect')}><MousePointer2 size={15} /> Inspect</button>
          <button className={`gis-tool-button ${activeTool === 'distance' ? 'active' : ''}`} onClick={() => chooseTool('distance')}><Ruler size={15} /> Distance</button>
          <button className={`gis-tool-button ${activeTool === 'area' ? 'active' : ''}`} onClick={() => chooseTool('area')}><ScanLine size={15} /> Area</button>
          <button className={`gis-tool-button ${activeTool === 'gps' ? 'active' : ''}`} onClick={() => { chooseTool('gps'); handleGpsPin(); }}><LocateFixed size={15} /> GPS pin</button>
          <button className={`gis-tool-button ${showSubdivision ? 'active' : ''}`} onClick={() => { chooseTool('subdivide'); toggleSubdivision(); }}><SplitSquareVertical size={15} /> Subdivide</button>
        </div>
        <div className="gis-tool-summary">
          <span className="gis-summary-dot" /> {discrepancyCount} boundary alerts
          <button className="gis-reset-button" onClick={() => { chooseTool('inspect'); setGpsPosition(null); }} title="Clear measurements and reset tools"><RotateCcw size={14} /></button>
        </div>
      </div>

      {/* Cadastral Map Container */}
      <div className="cadastral-map-container">
        {/* Leaflet DOM Node */}
        <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />

        <div className="map-tool-hint">
          {activeTool === 'distance' && (measuredDistance ? `Distance: ${(measuredDistance / 1000).toFixed(3)} km` : 'Click two points to measure distance')}
          {activeTool === 'area' && (measuredArea ? `Measured area: ${measuredArea} Ha` : 'Click three or more points to measure area')}
          {activeTool === 'gps' && (gpsPosition ? `GPS: ${gpsPosition[0].toFixed(5)}, ${gpsPosition[1].toFixed(5)}` : 'Locating current position...')}
          {activeTool === 'subdivide' && 'Subdivision preview uses the selected parcel boundary'}
          {activeTool === 'inspect' && 'Select a parcel to inspect the linked RoR'}
          {gpsError && <span className="gis-error"> {gpsError}</span>}
        </div>

        {/* Floating Layer Switcher */}
        <div className="map-floating-overlay">
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Base Layer:</span>
          <button
            onClick={() => setActiveLayerType('satellite')}
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: '4px',
              border: 'none',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              background: activeLayerType === 'satellite' ? 'var(--brand-primary)' : 'var(--bg-muted)',
              color: activeLayerType === 'satellite' ? '#ffffff' : 'var(--text-primary)'
            }}
          >
            {t('layer_satellite')}
          </button>
          <button
            onClick={() => setActiveLayerType('streets')}
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: '4px',
              border: 'none',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              background: activeLayerType === 'streets' ? 'var(--brand-primary)' : 'var(--bg-muted)',
              color: activeLayerType === 'streets' ? '#ffffff' : 'var(--text-primary)'
            }}
          >
            {t('layer_streets')}
          </button>
        </div>

        {/* Floating Selected Parcel Inspector Card */}
        {selectedFeature && (
          <div style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            width: '320px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-medium)',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-md)',
            padding: '1.25rem',
            zIndex: 1000
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Khasra {currentProps.khasra}
              </span>
              <StatusBadge status={currentProps.status} />
            </div>

            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.875rem' }}>
              {currentProps.village}, {currentProps.tehsil}, {currentProps.district}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8125rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Registered Owner:</span>
                <span style={{ fontWeight: 600 }}>{currentProps.owner}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Registered Text Area:</span>
                <span style={{ fontWeight: 700, color: 'var(--brand-emerald)' }}>{currentProps.registeredAreaHa} Ha</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Computed GIS Area:</span>
                <span style={{ fontWeight: 700, color: spatialEval?.isAligned ? 'var(--brand-emerald)' : 'var(--brand-red)' }}>
                  {spatialEval?.calculatedGisHa} Ha
                </span>
              </div>

              {/* Spatial Geodesic Discrepancy Status */}
              <div style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '6px',
                marginTop: '0.25rem',
                background: spatialEval?.isAligned ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                border: `1px solid ${spatialEval?.isAligned ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                color: spatialEval?.isAligned ? 'var(--brand-emerald)' : 'var(--brand-red)',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                {spatialEval?.isAligned ? (
                  <span>✓ {t('tolerance_passed')}</span>
                ) : (
                  <span>⚠️ {t('tolerance_disputed')} ({spatialEval?.variancePct}%)</span>
                )}
              </div>

              {currentProps.disputeReason && (
                <div style={{ fontSize: '0.7rem', color: '#fca5a5', marginTop: '0.35rem', lineHeight: 1.3 }}>
                  {currentProps.disputeReason}
                </div>
              )}
            </div>

            {/* Inspect RoR button */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <button
                onClick={() => {
                  const match = records.find(r => r.khasraNumber === currentProps.khasra);
                  if (match) {
                    openCertificate(match);
                  }
                }}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.45rem', fontSize: '0.8125rem' }}
              >
                {t('action_view_cert')}
              </button>
            </div>
          </div>
        )}

        {/* Map Legend Box */}
        <div className="map-legend">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Cadastral Map Legend
          </div>
          <div className="legend-item">
            <div className="legend-color-box" style={{ background: '#10b981' }} />
            <span>Verified Digitized Parcel</span>
          </div>
          <div className="legend-item">
            <div className="legend-color-box" style={{ background: '#f59e0b' }} />
            <span>Target / Selected Parcel</span>
          </div>
          <div className="legend-item">
            <div className="legend-color-box" style={{ background: '#ef4444' }} />
            <span>Disputed Boundary / Anomaly</span>
          </div>
        </div>
      </div>
    </div>
  );
}
