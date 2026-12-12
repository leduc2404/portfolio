import { useEffect, useId, useMemo, useState } from 'react';
import { diagrams } from '../../data/diagrams';
import { useLang } from '../../i18n/lang';
import { AlertTriangle, ChevronLeft, ChevronRight, Pause, Play } from '../Icons';

const EMPTY_NODES = [];

export default function SystemBlueprint({ slug, mode = 'full', headerTag = '' }) {
  const { lang, t } = useLang();
  const uid = useId().replace(/:/g, '');
  const diagram = diagrams[slug];
  const [selectedId, setSelectedId] = useState(
    () => diagram?.defaultNode ?? diagram?.nodes?.[0]?.id ?? ''
  );
  const [tracing, setTracing] = useState(false);

  const isCompact = mode === 'compact' && Boolean(diagram?.compactViewBox);
  const nodes = useMemo(() => diagram?.nodes ?? EMPTY_NODES, [diagram]);
  const resolvedId = nodes.some((node) => node.id === selectedId)
    ? selectedId
    : diagram?.defaultNode ?? nodes[0]?.id ?? '';
  const activeIndex = Math.max(
    0,
    nodes.findIndex((node) => node.id === resolvedId)
  );
  const activeNode = nodes[activeIndex] ?? nodes[0];

  useEffect(() => {
    if (!tracing || nodes.length < 2) return undefined;
    const id = window.setInterval(() => {
      setSelectedId((current) => {
        const idx = nodes.findIndex((node) => node.id === current);
        const nextIdx = (idx + 1) % nodes.length;
        return nodes[nextIdx].id;
      });
    }, 1850);
    return () => window.clearInterval(id);
  }, [tracing, nodes]);

  if (!diagram || !activeNode) return null;

  const selectIndex = (nextIndex) => {
    setTracing(false);
    const wrapped = (nextIndex + nodes.length) % nodes.length;
    setSelectedId(nodes[wrapped].id);
  };

  const handleNodeKeyDown = (event, index) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      selectIndex(index + 1);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      selectIndex(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(nodes.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setTracing(false);
      setSelectedId(nodes[index].id);
    }
  };

  const titleId = `blueprint-title-${uid}`;
  const descId = `blueprint-desc-${uid}`;
  const arrowId = `blueprint-arrow-${uid}`;
  const arrowActiveId = `blueprint-arrow-active-${uid}`;

  const viewBox = isCompact ? diagram.compactViewBox : diagram.viewBox;
  const edges = isCompact ? diagram.compactEdges ?? [] : diagram.edges ?? [];
  const annotations = isCompact ? diagram.compactAnnotations ?? [] : diagram.annotations ?? [];
  const footerText = isCompact
    ? diagram.compactFooterLabel?.[lang]
    : diagram.footerLabel?.[lang];
  const footerY = isCompact ? diagram.compactFooterY : diagram.footerY;
  const vbWidth = Number(viewBox.split(' ')[2]) || 420;

  return (
    <figure
      className={`case-diagram${isCompact ? ' is-compact' : ''}`}
      data-blueprint={slug}
    >
      <figcaption className="blueprint-head">
        <span className="blueprint-label">
          {headerTag ? `${headerTag} · ` : ''}
          {t.case.diagram}
        </span>

        <div className="blueprint-controls" role="toolbar" aria-label={t.a11y.blueprintControls}>
          <button
            type="button"
            className={`blueprint-btn${tracing ? ' is-active' : ''}`}
            onClick={() => setTracing((value) => !value)}
            aria-pressed={tracing}
          >
            {tracing ? <Pause width={11} height={11} /> : <Play width={11} height={11} />}
            <span>{tracing ? t.case.traceStop : t.case.traceStart}</span>
          </button>

          <div className="blueprint-stepper">
            <button
              type="button"
              className="blueprint-step-btn"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label={t.case.prevStage}
            >
              <ChevronLeft width={13} height={13} />
            </button>
            <span className="blueprint-counter mono">
              {String(activeIndex + 1).padStart(2, '0')} / {String(nodes.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="blueprint-step-btn"
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label={t.case.nextStage}
            >
              <ChevronRight width={13} height={13} />
            </button>
          </div>
        </div>
      </figcaption>

      <div className="blueprint-canvas">
        <svg
          viewBox={viewBox}
          role="img"
          aria-labelledby={`${titleId} ${descId}`}
          focusable="false"
        >
          <title id={titleId}>{diagram.title[lang]}</title>
          <desc id={descId}>{diagram.desc[lang]}</desc>

          <defs>
            <marker
              id={arrowId}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" className="diagram-arrow" />
            </marker>
            <marker
              id={arrowActiveId}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" className="diagram-arrow-active" />
            </marker>
          </defs>

          {annotations.map((item, idx) =>
            item.type === 'divider' ? (
              <line
                key={`ann-${idx}`}
                x1={item.x1}
                y1={item.y1}
                x2={item.x2}
                y2={item.y2}
                className="diagram-line diagram-divider"
              />
            ) : (
              <text
                key={`ann-${idx}`}
                x={item.x}
                y={item.y}
                textAnchor={item.align === 'middle' ? 'middle' : undefined}
                className="diagram-label"
              >
                {typeof item.text === 'string' ? item.text : item.text?.[lang]}
              </text>
            )
          )}

          {edges.map((edge, idx) => {
            const isConnected = edge.from === activeNode.id || edge.to === activeNode.id;
            return (
              <g key={`edge-${idx}`}>
                <path
                  d={edge.path}
                  className={`diagram-line${edge.dashed ? ' is-dashed' : ''}${isConnected ? ' is-connected' : ''}`}
                  markerEnd={`url(#${isConnected ? arrowActiveId : arrowId})`}
                />
                {isConnected ? (
                  <path d={edge.path} className="diagram-pulse" pathLength="100" />
                ) : null}
              </g>
            );
          })}

          {nodes.map((node, index) => {
            const isActive = node.id === activeNode.id;
            const nx = isCompact ? node.cx : node.x;
            const ny = isCompact ? node.cy : node.y;
            const nw = isCompact ? node.cw : node.w;
            const nh = isCompact ? node.ch : node.h;

            const titleText = node.title[lang];
            const metaText = isCompact ? node.shortMeta?.[lang] ?? node.meta?.[lang] : node.meta?.[lang];
            const extra = !isCompact ? node.extraLines?.[lang] ?? [] : [];
            const bottom = !isCompact ? node.bottomLabel?.[lang] : '';

            const stageX = nx + (isCompact ? 8 : node.narrow ? 12 : 14);
            const stageY = ny + (isCompact ? 16 : node.narrow ? 22 : 22);
            const titleX = isCompact ? stageX : nx + (node.narrow ? 34 : 38);
            const titleY = isCompact ? ny + 33 : ny + (node.narrow ? 20 : 21);
            const metaX = isCompact ? stageX : nx + (node.narrow ? 12 : 38);
            const metaY = isCompact ? ny + nh - 12 : ny + 37;

            return (
              <g
                key={node.id}
                className={`diagram-group${isActive ? ' is-selected' : ' is-receded'}${node.key ? ' is-key' : ''}`}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${node.stage} ${titleText}`}
                onClick={() => {
                  setTracing(false);
                  setSelectedId(node.id);
                }}
                onMouseEnter={() => {
                  if (!tracing) setSelectedId(node.id);
                }}
                onKeyDown={(event) => handleNodeKeyDown(event, index)}
              >
                <rect
                  x={nx}
                  y={ny}
                  width={nw}
                  height={nh}
                  rx="0"
                  className={`diagram-node${node.key ? ' diagram-node-key' : ''}${isActive ? ' is-active' : ''}`}
                />
                <text x={stageX} y={stageY} className="diagram-stage">
                  {node.stage}
                </text>
                <text x={titleX} y={titleY} className="diagram-title">
                  {titleText}
                </text>
                {metaText ? (
                  <text x={metaX} y={metaY} className="diagram-meta">
                    {metaText}
                  </text>
                ) : null}
                {extra.map((line, lineIdx) => (
                  <text
                    key={line}
                    x={metaX}
                    y={ny + (extra.length > 3 ? 42 + lineIdx * 22 : 40 + lineIdx * 16)}
                    className="diagram-meta"
                  >
                    {line}
                  </text>
                ))}
                {bottom ? (
                  <text x={metaX} y={ny + nh - 14} className="diagram-label">
                    {bottom}
                  </text>
                ) : null}
              </g>
            );
          })}

          {footerText ? (
            <text
              x={vbWidth / 2}
              y={footerY ?? 414}
              className="diagram-label"
              textAnchor="middle"
            >
              {footerText}
            </text>
          ) : null}
        </svg>
      </div>

      {isCompact ? (
        <div className="blueprint-guard-strip" aria-live="polite">
          <div className="blueprint-guard-head">
            <span className="blueprint-guard-tag mono">
              <AlertTriangle width={13} height={13} />
              {t.case.guardBadge} · {activeNode.stage} {activeNode.title[lang]}
            </span>
          </div>
          <p className="blueprint-guard-body">{activeNode.detail[lang].guard}</p>
        </div>
      ) : (
        <div className="blueprint-inspector" aria-live="polite">
          <div className="blueprint-inspector-head">
            <span className="blueprint-inspector-stage mono">{activeNode.stage}</span>
            <strong className="blueprint-inspector-title">{activeNode.title[lang]}</strong>
            {activeNode.meta?.[lang] ? (
              <span className="blueprint-inspector-meta mono">{activeNode.meta[lang]}</span>
            ) : null}
          </div>
          <dl className="blueprint-inspector-grid">
            <div>
              <dt>{t.case.mechanism}</dt>
              <dd>{activeNode.detail[lang].mechanism}</dd>
            </div>
            <div>
              <dt>{t.case.guard}</dt>
              <dd>{activeNode.detail[lang].guard}</dd>
            </div>
          </dl>
        </div>
      )}
    </figure>
  );
}
