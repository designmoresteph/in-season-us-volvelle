// ============================================================================
// IN SEASON — US SEASONAL VOLVELLE SVG & PRINT ENGINE
// Pure zero-dependency SVG generator for 2D, 3D Isometric, and 1:1 8.5"×11" Print
// ============================================================================

window.VolvelleEngine = (function () {
  const IN_SEASON_WORDMARK_PATH = "M528.4 156.5L533.5 156.0L534.5 155.1L536.5 155.0L541.5 153.0L547.5 149.0L551.4 144.5L554.4 143.5L556.5 145.4L560.0 152.5L561.5 154.0L596.5 154.1L601.4 150.5L605.0 142.5L602.1 139.5L601.1 136.5L600.1 126.5L600.0 71.5L597.1 66.5L597.0 64.5L595.0 60.5L587.5 51.6L576.5 46.0L569.5 44.0L558.5 42.0L551.5 41.6L529.5 42.0L527.5 42.9L522.5 43.0L521.5 43.9L514.5 45.0L504.5 49.0L496.0 56.5L493.0 60.5L489.6 68.5L488.9 71.5L489.0 78.5L491.5 82.4L493.5 84.1L530.5 84.4L534.0 79.5L535.4 73.5L538.5 71.1L542.4 70.5L547.5 71.4L549.9 74.5L550.5 77.4L550.6 80.5L550.0 81.5L550.5 83.9L544.5 85.0L543.5 85.9L540.5 86.0L539.5 86.9L536.5 87.0L535.5 87.9L532.5 88.0L530.5 88.9L527.5 89.0L526.5 89.9L514.5 92.0L510.5 93.9L504.5 95.0L500.5 97.0L492.0 104.5L488.6 110.5L486.0 117.5L485.0 122.5L485.0 129.5L485.9 131.5L486.0 135.5L489.0 141.5L494.9 148.5L499.5 152.0L507.5 155.0L517.5 157.0L527.5 157.0Z M542.5 127.9L538.5 127.6L536.5 126.6L533.1 121.5L533.4 116.5L534.4 113.5L536.4 111.5L539.5 109.1L546.5 106.1L549.5 106.0L550.9 107.5L550.9 116.5L549.6 122.5L547.6 125.5L542.9 127.5Z M434.4 156.5L447.5 156.0L450.5 154.1L455.5 153.0L463.5 149.0L470.5 144.0L475.0 139.5L480.0 129.5L482.4 121.5L482.1 118.5L478.5 114.0L442.5 113.6L440.5 114.0L438.6 115.5L436.6 119.5L435.6 123.5L434.6 124.5L430.5 126.9L424.5 127.0L419.5 124.6L417.5 121.6L417.0 118.5L416.1 117.5L416.0 111.5L413.5 109.6L419.5 108.4L479.5 108.1L483.1 103.5L484.0 94.5L482.0 80.5L480.0 73.5L479.1 72.5L479.0 70.5L475.0 62.5L468.5 55.0L457.5 47.6L446.5 44.0L428.5 41.0L423.5 41.0L421.5 41.9L414.5 42.0L412.5 42.9L403.5 44.0L399.5 45.9L397.5 46.0L389.5 50.0L382.6 55.5L378.0 60.5L373.0 68.5L369.0 78.5L366.0 95.5L365.9 101.5L367.0 112.5L367.9 113.5L370.0 124.5L377.0 137.5L384.5 145.0L393.5 151.0L401.5 154.0L409.5 156.0L417.5 156.4L418.5 157.0L433.5 157.0Z M429.5 86.6L416.5 86.6L416.1 80.5L418.4 74.5L420.4 72.5L423.5 71.0L428.5 71.0L430.5 71.4L432.9 73.5L434.9 77.5L436.6 85.5L430.5 86.0Z M303.4 157.5L316.5 157.0L329.5 154.0L330.5 153.1L335.5 152.0L339.5 150.1L348.4 144.5L355.4 137.5L359.0 131.5L364.0 116.5L365.0 104.5L364.1 102.5L364.0 98.5L363.1 97.5L361.0 89.5L359.0 85.5L355.0 79.5L349.5 74.0L335.5 66.6L318.5 61.0L291.5 53.6L288.0 51.5L286.1 47.5L286.4 42.5L288.4 39.5L292.5 37.0L297.5 36.1L301.5 36.4L305.5 37.4L308.9 41.5L310.9 46.5L311.0 48.5L311.9 49.5L311.6 53.5L312.5 54.0L357.5 54.0L360.0 47.5L360.0 40.5L358.0 33.5L357.1 32.5L357.0 30.5L355.0 26.5L350.5 20.6L340.5 12.0L329.5 7.0L320.5 5.0L305.5 3.6L304.5 3.0L285.5 3.0L283.5 3.9L273.5 5.0L272.5 5.9L269.5 6.0L268.5 6.9L265.5 7.0L254.5 12.0L245.6 18.5L240.0 25.5L236.6 32.5L234.0 40.5L234.0 60.5L235.9 64.5L236.0 66.5L240.0 74.5L242.0 77.5L248.5 84.0L260.5 91.0L274.5 96.0L298.5 102.4L309.5 106.4L311.5 112.4L311.6 116.5L310.6 118.5L306.5 121.9L300.5 123.0L292.5 122.6L289.5 121.6L284.5 116.6L284.0 113.5L283.1 112.5L282.0 104.5L280.5 103.0L239.5 102.9L236.5 104.0L233.0 108.5L232.0 115.5L234.0 124.5L235.9 127.5L237.0 131.5L242.0 138.5L247.5 144.0L257.5 150.0L264.5 153.0L271.5 155.0L283.5 157.0L302.5 158.0Z M57.0 154.5L57.4 135.5L58.0 134.5L58.0 17.5L57.1 15.5L57.0 11.5L52.5 7.0L44.5 6.6L43.5 6.0L11.5 6.0L7.5 8.0L5.5 9.9L3.0 13.5L2.9 146.5L8.5 154.0L21.5 154.4L22.5 155.0L53.5 154.0L54.5 151.0L55.9 152.5L56.5 155.1Z M784.4 156.5L791.5 156.0L798.5 154.1L801.5 154.0L811.5 149.0L820.4 142.5L827.0 133.5L831.0 125.5L833.0 118.5L834.0 113.5L834.4 102.5L835.0 101.5L834.0 83.5L833.1 82.5L833.0 79.5L832.1 78.5L832.0 76.5L831.1 75.5L831.0 73.5L829.0 68.5L824.0 60.5L816.5 53.0L803.5 46.0L794.5 43.0L787.5 42.6L786.5 42.0L773.5 41.6L762.5 42.0L761.5 42.9L751.5 44.0L738.5 50.0L732.5 54.0L725.0 62.5L721.6 68.5L717.0 81.5L715.6 96.5L716.0 110.5L716.9 112.5L717.0 116.5L717.9 117.5L718.0 120.5L718.9 121.5L720.0 126.5L724.0 134.5L729.0 141.5L736.5 147.4L743.5 151.4L758.5 156.0L766.5 156.4L767.5 157.0L783.5 157.0Z M778.5 125.9L771.5 125.6L768.5 122.6L766.1 117.5L765.1 106.5L765.1 88.5L766.4 79.5L768.4 75.5L772.5 73.1L775.4 72.5L777.5 73.0L781.5 75.4L783.9 79.5L785.6 92.5L784.6 112.5L782.6 123.5L778.9 125.5Z M667.4 156.5L679.5 156.0L680.5 155.1L687.5 154.0L697.5 150.0L704.5 145.0L710.4 137.5L713.0 131.5L714.4 123.5L714.0 111.5L713.0 107.5L709.0 100.5L705.5 96.6L700.5 93.0L696.5 90.6L687.5 87.0L655.5 79.6L653.5 78.6L651.1 73.5L651.4 71.5L652.4 69.5L654.5 68.1L662.5 67.4L666.9 69.5L669.9 74.5L671.5 80.0L707.5 80.0L710.4 78.5L710.1 76.5L711.4 73.5L711.0 66.5L710.1 65.5L710.0 63.5L708.0 59.5L699.5 51.0L689.5 46.0L679.5 43.0L659.5 41.6L644.5 42.0L642.5 42.9L639.5 43.0L638.5 43.9L631.5 45.0L622.5 49.0L615.6 54.5L612.0 58.5L610.0 61.5L607.0 69.5L606.0 76.5L607.0 86.5L611.0 95.5L617.5 102.4L624.5 107.0L667.5 119.1L668.0 125.5L667.0 127.5L664.5 129.9L659.5 130.9L656.5 130.6L652.5 129.6L650.1 127.5L648.1 124.5L648.0 122.5L646.1 119.5L646.1 117.5L645.5 116.9L606.5 117.0L605.9 117.5L606.6 119.5L605.0 122.5L605.0 128.5L605.9 129.5L606.0 132.5L609.0 138.5L615.5 145.4L620.5 149.0L628.5 152.4L640.5 156.0L652.5 156.4L653.5 157.0L666.5 157.0Z M179.0 153.5L183.4 149.5L185.4 145.5L185.4 81.5L185.0 72.5L184.1 71.5L184.0 68.5L182.1 64.5L182.0 62.5L179.0 56.5L175.5 52.0L167.5 46.0L153.5 42.0L139.5 42.0L131.5 44.0L125.5 47.0L114.5 55.9L113.5 55.6L112.0 50.5L110.5 48.6L109.5 45.6L108.5 45.0L101.5 44.6L100.5 44.0L75.5 43.9L72.5 45.0L70.6 46.5L69.6 48.5L67.9 49.5L67.0 145.5L68.0 148.5L71.5 152.4L73.5 154.1L75.5 154.4L105.5 154.4L110.5 154.0L115.4 150.5L116.5 151.0L117.1 150.5L117.4 88.5L119.4 81.5L122.5 78.1L129.5 78.0L132.5 80.4L133.5 80.4L134.6 86.5L135.0 149.5L142.5 154.1L178.5 154.1Z M869.4 154.5L883.5 154.0L887.4 151.5L889.5 149.0L891.0 148.5L891.1 87.5L892.0 82.5L893.1 80.5L895.4 78.5L898.5 78.0L899.5 77.1L902.5 77.4L904.5 79.0L906.5 81.4L908.0 85.5L908.0 148.5L908.5 149.0L909.4 148.5L914.5 154.0L918.5 154.4L951.5 154.1L954.5 152.0L958.1 147.5L958.4 143.5L959.0 104.5L958.4 102.5L958.0 73.5L954.0 59.5L949.5 52.9L945.5 49.0L940.5 46.0L932.5 43.0L923.5 41.9L911.5 42.0L910.5 42.9L907.5 43.0L897.5 48.0L891.5 53.9L888.5 55.9L886.0 54.5L885.0 50.5L882.5 45.6L881.5 45.0L875.5 44.0L847.5 44.0L842.6 47.5L840.0 52.5L840.0 90.5L840.6 92.5L840.0 142.5L841.0 149.5L841.5 150.4L842.5 150.4L844.5 152.4L847.5 154.0L868.5 155.0Z";

  const PYRAMID_COORDS = [
    { x: -28.5, y: -200.0 }, { x: -9.5, y: -200.0 }, { x: 9.5, y: -200.0 }, { x: 28.5, y: -200.0 },
    { x: -19.0, y: -161.0 }, { x: 0.0, y: -161.0 }, { x: 19.0, y: -161.0 },
    { x: -9.5, y: -122.0 }, { x: 9.5, y: -122.0 },
    { x: 0.0, y: -83.0 }
  ];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function describeAnnularSector(cx, cy, rInner, rOuter, startAngle, endAngle) {
    const o1 = polarToCartesian(cx, cy, rOuter, startAngle);
    const o2 = polarToCartesian(cx, cy, rOuter, endAngle);
    const i2 = polarToCartesian(cx, cy, rInner, endAngle);
    const i1 = polarToCartesian(cx, cy, rInner, startAngle);
    const largeArc = (endAngle - startAngle) > 180 ? 1 : 0;
    return [
      `M ${o1.x.toFixed(2)} ${o1.y.toFixed(2)}`,
      `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${o2.x.toFixed(2)} ${o2.y.toFixed(2)}`,
      `L ${i2.x.toFixed(2)} ${i2.y.toFixed(2)}`,
      `A ${rInner} ${rInner} 0 ${largeArc} 0 ${i1.x.toFixed(2)} ${i1.y.toFixed(2)}`,
      'Z'
    ].join(' ');
  }

  function describeArcPath(cx, cy, r, startAngle, endAngle) {
    const p1 = polarToCartesian(cx, cy, r, startAngle);
    const p2 = polarToCartesian(cx, cy, r, endAngle);
    const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
    return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  function getCatalogMap(customItems) {
    const map = { ...window.PRODUCE_BY_ID };
    (customItems || []).forEach(c => {
      map[c.id] = c;
    });
    return map;
  }

  // Pick a balanced starter basket of 8 signature fruits + 8 signature vegetables for a state
  function getStarterBasket(stateCode, regionOverride) {
    const st = window.US_STATES_BY_CODE[stateCode] || window.US_STATES_BY_CODE.CA;
    const regionKey = regionOverride || st.region;
    const baseCal = window.REGIONAL_CALENDARS[regionKey] || window.REGIONAL_CALENDARS.california;
    const freq = {};
    baseCal.forEach(monthList => {
      (monthList || []).slice(0, 10).forEach((id, rank) => {
        if (!window.PRODUCE_BY_ID[id]) return;
        freq[id] = (freq[id] || 0) + (12 - rank);
      });
    });
    const ranked = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
    const fruits = ranked.filter(id => window.PRODUCE_BY_ID[id].type === 'fruit').slice(0, 8);
    const veggies = ranked.filter(id => window.PRODUCE_BY_ID[id].type !== 'fruit').slice(0, 8);
    return [...fruits, ...veggies];
  }

  // Adjust generic produce harvest months for freezing northern climates (so Boston doesn't show March strawberries or April fresh garlic!)
  const COLD_WINTER_REGIONS = new Set(['northeast', 'midwest', 'mountain', 'alaska']);
  const STORAGE_AND_HARDY_IDS = new Set([
    'fruit_apple','fruit_pear','fruit_bosc_pear','fruit_cranberry',
    'veg_butternut','veg_acorn_squash','veg_delicata','veg_kale','veg_parsnip',
    'veg_turnip','veg_cabbage','veg_red_cabbage','veg_beet','veg_carrot',
    'veg_onion','veg_potato','veg_leek','veg_shiitake','veg_brussels','veg_collards','veg_shallot'
  ]);

  function isInSeasonForRegion(item, mIdx, regionKey) {
    if (!item || !Array.isArray(item.months) || !item.months.includes(mIdx)) return false;
    if (COLD_WINTER_REGIONS.has(regionKey) && !STORAGE_AND_HARDY_IDS.has(item.id)) {
      // Freezing winter / early spring months (Jan, Feb, Mar, Apr, Nov, Dec) don't grow warm-weather crops outdoors
      if (regionKey === 'alaska' && (mIdx <= 4 || mIdx >= 9)) return false;
      if (mIdx <= 3 || mIdx >= 10) return false;
    }
    return true;
  }

  // Compute the 12-month harvest calendar for a US state
  // When config.selectedIds is provided, shows ONLY the user's chosen produce in their authentic harvest months
  function computeCalendar(config) {
    const st = window.US_STATES_BY_CODE[config.stateCode] || window.US_STATES_BY_CODE.CA;
    const regionKey = config.regionOverride || st.region;
    const baseCal = window.REGIONAL_CALENDARS[regionKey] || window.REGIONAL_CALENDARS.california;
    const catalogMap = getCatalogMap(config.customItems);

    // Basket-driven mode (Step 2 interactive curation: starts with 8 fruits + 8 veggies, user adds/removes freely)
    if (Array.isArray(config.selectedIds)) {
      const selSet = new Set(config.selectedIds.filter(id => catalogMap[id]));
      return window.MONTH_NAMES.map((monthName, mIdx) => {
        const chosen = [];
        const seen = new Set();
        const add = (id) => {
          if (!id || seen.has(id) || !selSet.has(id) || !catalogMap[id] || chosen.length >= 10) return;
          seen.add(id);
          chosen.push(catalogMap[id]);
        };
        // Prioritize state's authentic regional timing first, then climate-adjusted peak months
        (baseCal[mIdx] || []).forEach(add);
        [...selSet].forEach(id => {
          const item = catalogMap[id];
          if (isInSeasonForRegion(item, mIdx, regionKey)) add(id);
        });
        chosen.sort((a, b) => (a.type === b.type ? 0 : a.type === 'fruit' ? -1 : 1));
        return { month: monthName, monthIdx: mIdx, items: chosen.slice(0, 10) };
      });
    }

    // Full-year fallback mode (e.g. print.html direct state load)
    const excludeSet = new Set(config.excludeIds || []);
    const includeIds = (config.includeIds || []).filter(id => !excludeSet.has(id) && catalogMap[id]);
    const customIds = (config.customItems || []).map(c => c.id).filter(id => !excludeSet.has(id));
    const priorityIds = [...customIds, ...includeIds];
    const allCatalogIds = [...Object.keys(catalogMap)].filter(id => !excludeSet.has(id));

    return window.MONTH_NAMES.map((monthName, mIdx) => {
      const chosen = [];
      const seen = new Set();
      const addIfValid = (id) => {
        if (!id || seen.has(id) || excludeSet.has(id) || !catalogMap[id]) return;
        seen.add(id);
        chosen.push(catalogMap[id]);
      };

      priorityIds.forEach(id => {
        const item = catalogMap[id];
        if (item && Array.isArray(item.months) && item.months.includes(mIdx) && chosen.length < 10) {
          addIfValid(id);
        }
      });
      (baseCal[mIdx] || []).forEach(id => { if (chosen.length < 10) addIfValid(id); });
      if (chosen.length < 10) {
        allCatalogIds.forEach(id => {
          const item = catalogMap[id];
          if (chosen.length < 10 && item && item.months && item.months.includes(mIdx)) addIfValid(id);
        });
      }
      if (chosen.length < 10) {
        allCatalogIds.forEach(id => { if (chosen.length < 10) addIfValid(id); });
      }
      chosen.sort((a, b) => (a.type === b.type ? 0 : a.type === 'fruit' ? -1 : 1));
      return { month: monthName, monthIdx: mIdx, items: chosen.slice(0, 10) };
    });
  }

  function renderProduceMedallion(item) {
    const label = item.name.length > 11 ? item.name.slice(0, 10) + '…' : item.name;
    const imgSrc = item.dataUrl || item.file;
    const spriteMarkup = imgSrc
      ? `<image href="${esc(imgSrc)}" x="-10.5" y="-11.5" width="21" height="21" preserveAspectRatio="xMidYMid meet"/>`
      : `<circle cx="0" cy="-1.5" r="8.2" fill="#E8E4D3" stroke="#435E35" stroke-width="0.7" stroke-dasharray="1.8 1.4"/>
         <text x="0" y="1" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.2" font-weight="700" fill="#435E35">${esc(item.name.slice(0, 2).toUpperCase())}</text>`;

    return `
      <g class="produce-medallion">
        ${spriteMarkup}
        <text x="0" y="13.2" text-anchor="middle" font-family="'EB Garamond', Georgia, serif" font-size="3.9" font-weight="600" fill="#2A3A22" letter-spacing="0.01em">${esc(label)}</text>
      </g>`;
  }

  function renderBaseDiscGroup(config, uid, isPrint, printOpts) {
    const R = 248;
    const rSectorOuter = 234;
    const rSectorInner = 54;
    const step = 30;
    const calendar = computeCalendar(config);
    const inkColor = config.coverColor || '#435E35';

    let wedges = '';
    let content = '';

    calendar.forEach((sec, i) => {
      const midA = i * step;
      const startA = midA - step / 2;
      const endA = midA + step / 2;
      const wedgePath = describeAnnularSector(0, 0, rSectorInner, R, startA, endA);
      const p1 = polarToCartesian(0, 0, rSectorInner, startA);
      const p2 = polarToCartesian(0, 0, R, startA);

      wedges += `
        <path d="${wedgePath}" fill="#F9F7EB" stroke="none"/>
        <line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${inkColor}" stroke-width="0.95"/>`;

      const rimArcId = `rim-${uid}-${i}`;
      const rimArcD = describeArcPath(0, 0, 239, startA + 2.5, endA - 2.5);

      const pyramidSvg = PYRAMID_COORDS.map((pt, idx) => {
        const item = sec.items[idx];
        if (!item) return '';
        return `<g transform="translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})">${renderProduceMedallion(item)}</g>`;
      }).join('');

      content += `
        <defs><path id="${rimArcId}" d="${rimArcD}"/></defs>
        <text font-family="'JetBrains Mono', monospace" font-size="6.2" font-weight="700" fill="${inkColor}" letter-spacing="0.06em">
          <textPath href="#${rimArcId}" startOffset="50%" text-anchor="middle">${esc(sec.month)}</textPath>
        </text>
        <g transform="rotate(${midA})">${pyramidSvg}</g>`;
    });

    const punchMark = (isPrint && printOpts?.crosshairs !== false) ? `
      <g class="punch-mark" stroke="#D92662" stroke-width="0.65" fill="none">
        <circle cx="0" cy="0" r="6.24" fill="#FFFFFF" fill-opacity="0.7" stroke="#D92662" stroke-width="0.6"/>
        <line x1="-11" y1="0" x2="11" y2="0"/>
        <line x1="0" y1="-11" x2="0" y2="11"/>
      </g>` : '';

    return `
      <g class="layer-base">
        <circle cx="0" cy="0" r="${R}" fill="#F9F7EB" stroke="${inkColor}" stroke-width="0.75"/>
        <circle cx="0" cy="0" r="${rSectorOuter}" fill="#F9F7EB" stroke="none"/>
        ${wedges}
        ${content}
        <circle cx="0" cy="0" r="${rSectorInner}" fill="#F9F7EB" stroke="none"/>
        <circle cx="0" cy="0" r="${rSectorOuter}" fill="none" stroke="${inkColor}" stroke-width="0.75"/>
        <circle cx="0" cy="0" r="${R}" fill="none" stroke="${inkColor}" stroke-width="0.75"/>
        ${punchMark}
      </g>`;
  }

  function renderCoverDiscGroup(config, uid, isPrint, printOpts) {
    const st = config.stateCode ? window.US_STATES_BY_CODE[config.stateCode] : null;
    const coverColor = config.coverColor || '#435E35';
    const R = 235;
    const rSlitInner = 54;
    const rSlitOuter = 235;
    const slitStart = -15;
    const slitEnd = 15;
    const maskId = `slit-mask-${uid}`;
    const hatchId = `hatch-${uid}`;

    const slitWedgePath = describeAnnularSector(0, 0, rSlitInner, rSlitOuter + 1, slitStart, slitEnd);
    const slitBorderPath = describeAnnularSector(0, 0, rSlitInner, rSlitOuter - 1, slitStart, slitEnd);

    const subtitle = st
      ? (config.coverSubtitle || st.subtitle || st.name).toUpperCase().slice(0, 28)
      : '';
    const factLines = st
      ? (Array.isArray(config.factLines) && config.factLines.length ? config.factLines : st.fact)
      : [];

    const cutStroke = isPrint && printOpts?.cutlines !== false ? '#D92662' : 'none';
    const cutDash = isPrint && printOpts?.cutlines !== false ? 'stroke-dasharray="5 3"' : '';
    const hatchFill = isPrint && printOpts?.hatch !== false ? `url(#${hatchId})` : 'none';

    // Compute exact projected city pin coordinates on the 0..100 state outline if a city is entered
    let cityPinSvg = '';
    if (st && config.cityPin && window.STATE_PROJ && window.STATE_PROJ[st.code]) {
      const [cosLat, minX, minY, scale, ox, oy] = window.STATE_PROJ[st.code];
      const px = ox + (config.cityPin.lon * cosLat - minX) * scale;
      const py = oy + (-config.cityPin.lat - minY) * scale;
      cityPinSvg = `
        <g class="city-map-pin" transform="translate(${px.toFixed(1)}, ${py.toFixed(1)})">
          <circle cx="0" cy="0" r="3.6" fill="none" stroke="#F9F7EB" stroke-width="1.15" opacity="0.9"/>
          <circle cx="0" cy="0" r="1.7" fill="#F9F7EB"/>
        </g>`;
    }

    // State emblem on left (blank until a state is selected)
    const stateEmblem = !st
      ? ''
      : (st.useNanoMap && config.stateCode === 'CA' && !config.cityPin)
      ? `<g transform="translate(-112, -20) scale(0.8)">
           <image href="assets/nano-produce/california_map_nano.png" x="-52" y="-62" width="106" height="124" preserveAspectRatio="xMidYMid meet"/>
         </g>`
      : `<g transform="translate(-112, -20)">
           <g transform="translate(-44, -44) scale(0.88)">
             <path d="${st.path}" fill="#F9F7EB" fill-opacity="0.09" stroke="#F9F7EB" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round"/>
             ${cityPinSvg}
           </g>
         </g>`;

    const factSvg = factLines.slice(0, 4).map((line, i) =>
      `<text x="0" y="${-1 + i * 9}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="4.8" font-weight="500" fill="#F9F7EB" letter-spacing="-0.01em">${esc(line)}</text>`
    ).join('');

    const brassCenter = !isPrint ? `
      <g class="brass-eyelet">
        <circle cx="0" cy="0" r="8.2" fill="#C99A3B" stroke="#593D0B" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="5.6" fill="none" stroke="#FCEBB6" stroke-width="0.7" opacity="0.75"/>
        <circle cx="0" cy="0" r="3.4" fill="#2A2216"/>
      </g>` : '';

    const ownerName = String(config.ownerName || '').trim().toUpperCase().slice(0, 28);
    const nameArcId = `owner-arc-${uid}`;

    return `
      <g class="layer-cover">
        <defs>
          <mask id="${maskId}">
            <rect x="-260" y="-260" width="520" height="520" fill="white"/>
            ${!isPrint ? `<path d="${slitWedgePath}" fill="black"/>` : ''}
          </mask>
          <path id="${nameArcId}" d="M -127.3 181.9 A 222 222 0 0 0 127.3 181.9"/>
          <pattern id="${hatchId}" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#D92662" stroke-width="1.2"/>
          </pattern>
        </defs>

        <g mask="url(#${maskId})">
          <circle cx="0" cy="0" r="${R}" fill="${coverColor}" stroke="${isPrint ? '#1F2A1A' : 'none'}" stroke-width="${isPrint ? 0.9 : 0}"/>
          ${stateEmblem}

          <g transform="translate(116, -24)">
            <rect x="-58" y="-36" width="116" height="72" fill="none" stroke="#F9F7EB" stroke-width="0.6"/>
            <text x="0" y="-21" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="700" fill="#F9F7EB" letter-spacing="0.06em">DID YOU KNOW?</text>
            <line x1="-58" y1="-13" x2="58" y2="-13" stroke="#F9F7EB" stroke-width="0.5"/>
            ${factSvg}
          </g>

          <g transform="translate(0, 118)" fill="#F9F7EB">
            <g fill="#F9F7EB" transform="translate(-136, -24) scale(0.2830)">
              <path d="${IN_SEASON_WORDMARK_PATH}" fill="#F9F7EB" fill-rule="evenodd"/>
            </g>
            <text x="0" y="45" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10.2" font-weight="600" fill="#F9F7EB" letter-spacing="0.06em">${esc(subtitle)}</text>
          </g>

          ${ownerName ? `
          <text font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="600" fill="#F9F7EB" fill-opacity="0.88" letter-spacing="0.14em">
            <textPath href="#${nameArcId}" startOffset="50%" text-anchor="middle">${esc(ownerName)}</textPath>
          </text>` : ''}
        </g>

        ${isPrint ? `
          <path d="${slitBorderPath}" fill="#F9F7EB" stroke="none"/>
          <path d="${slitBorderPath}" fill="${hatchFill}" stroke="${cutStroke}" stroke-width="1.3" ${cutDash}/>
        ` : ''}
        ${isPrint && printOpts?.hatch !== false ? `
          <rect x="-35" y="-153.5" width="70" height="12" rx="1.5" fill="#F9F7EB" fill-opacity="0.95"/>
          <text x="0" y="-145" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="5.6" font-weight="700" fill="#D92662">✂ CUT 30° WINDOW</text>
        ` : ''}
        ${isPrint && printOpts?.crosshairs !== false ? `
          <circle cx="0" cy="0" r="6.24" fill="#FFFFFF" fill-opacity="0.32" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="0.6"/>
        ` : ''}
        ${brassCenter}
      </g>`;
  }

  function renderComposite2DSVG(config, uid = 'v2d') {
    const spin = Number(config.spinAngle) || 0;
    return `
      <svg viewBox="-262 -262 524 524" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive US Seasonal Harvest Volvelle">
        <g transform="rotate(${-spin})">${renderBaseDiscGroup(config, uid + '-b', false)}</g>
        ${renderCoverDiscGroup(config, uid + '-c', false)}
      </svg>`;
  }

  function renderLayerSVG(config, layer, uid, isPrint, printOpts) {
    const spin = isPrint ? 0 : (Number(config.spinAngle) || 0);
    const body = layer === 'base'
      ? `<g transform="rotate(${-spin})">${renderBaseDiscGroup(config, uid, isPrint, printOpts)}</g>`
      : renderCoverDiscGroup(config, uid, isPrint, printOpts);
    return `<svg viewBox="-262 -262 524 524" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  function renderPrintDossierHTML(config, printOpts) {
    const st = window.US_STATES_BY_CODE[config.stateCode] || window.US_STATES_BY_CODE.CA;
    const subtitle = (config.coverSubtitle || st.subtitle || st.name).toUpperCase();
    const cal = computeCalendar(config);
    const basePrintSVG = renderLayerSVG(config, 'base', 'prt-b', true, printOpts);
    const coverPrintSVG = renderLayerSVG(config, 'cover', 'prt-c', true, printOpts);

    const indexRows = cal.map(m => {
      const names = m.items.map(i => i.name).join(' · ');
      return `
        <div class="print-index-row">
          <span class="print-index-month">${m.month.slice(0, 3)}</span>
          <span class="print-index-items">${esc(names)}</span>
        </div>`;
    }).join('');

    return `
      <!-- PAGE 1: ASSEMBLY GUIDE & 12-MONTH HARVEST INDEX -->
      <article class="print-sheet print-sheet-guide">
        <header class="print-sheet-head">
          <div>
            <div class="print-kicker">IN SEASON · U.S. HARVEST VOLVELLE · PAGE 1 OF 3</div>
            <h2 class="print-title">${esc(subtitle)} — Assembly &amp; Harvest Guide</h2>
          </div>
          <div class="print-meta">8.5&Prime; &times; 11&Prime; US LETTER · PRINT AT 100% SCALE</div>
        </header>

        <div class="print-guide-steps">
          <div class="print-step-cell">
            <div class="print-step-num">01 / PRINT</div>
            <p>Print Pages 2 &amp; 3 at <strong>100% / Actual Size</strong> on 65–110 lb matte cardstock (176–200 gsm). Do not enable &ldquo;Fit to Page&rdquo;.</p>
          </div>
          <div class="print-step-cell">
            <div class="print-step-num">02 / CUT</div>
            <p>Cut out the outer circles on both discs. On Page 3 (Top Cover), use a craft knife to remove the <strong>30&deg; hatched viewing window</strong>.</p>
          </div>
          <div class="print-step-cell">
            <div class="print-step-num">03 / FASTEN</div>
            <p>Punch a <strong>3/16&Prime; hole</strong> at the center mark of both discs. Stack Cover over Base and fasten with a brushed brass eyelet or paper brad.</p>
          </div>
        </div>

        <div class="print-index-section">
          <div class="print-index-head">YOUR CUSTOM 12-MONTH PRODUCE CHART (${esc(st.name.toUpperCase())})</div>
          <div class="print-index-grid">${indexRows}</div>
        </div>

        <footer class="print-sheet-foot">
          <span>IN SEASON — CUSTOM PAPER VOLVELLE</span>
          <span>FINISHED DIAMETER: &Oslash; 8.40&Prime; BASE / &Oslash; 7.95&Prime; COVER</span>
        </footer>
      </article>

      <!-- PAGE 2: BOTTOM HARVEST WHEEL (1:1 Ø 8.40") -->
      <article class="print-sheet print-sheet-disc">
        <div class="print-disc-header">
          <span>PAGE 2 OF 3 — BOTTOM BASE WHEEL (&Oslash; 8.40&Prime;)</span>
          <span>${esc(subtitle)} · CUT OUTER CIRCLE &amp; PUNCH CENTER</span>
        </div>
        <div class="print-disc-stage print-disc-base">
          ${basePrintSVG}
        </div>
      </article>

      <!-- PAGE 3: TOP DIE-CUT COVER PLATE (1:1 Ø 7.95") -->
      <article class="print-sheet print-sheet-disc">
        <div class="print-disc-header">
          <span>PAGE 3 OF 3 — TOP DIE-CUT COVER PLATE (&Oslash; 7.95&Prime;)</span>
          <span>CUT OUTER CIRCLE + 30&deg; WINDOW + 3/16&Prime; CENTER HOLE</span>
        </div>
        <div class="print-disc-stage print-disc-cover">
          ${coverPrintSVG}
        </div>
      </article>
    `;
  }

  return {
    getStarterBasket,
    computeCalendar,
    renderComposite2DSVG,
    renderLayerSVG,
    renderPrintDossierHTML
  };
})();
