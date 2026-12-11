import { useEffect, useId, useMemo, useState } from 'react';
import { diagrams } from '../../data/diagrams';
import { useLang } from '../../i18n/lang';
import { ChevronLeft, ChevronRight, Pause, Play } from '../Icons';

const EMPTY_NODES = [];

export default function SystemBlueprint({ slug }) {
  const { lang, t } = useLang();
  const uid = useId().replace(/:/g, '');
  const diagram = diagrams[slug];
  const [activeId, setActiveId] = useState(() => diagram?.defaultNode ?? diagram?.nodes?.[0]?.id ?? '');
  const [tracing, setTracing] = useState(false);

  const nodes = useMemo(() => diagram?.nodes ?? EMPTY_NODES, [diagram]);
  const activeIndex = Math.max(
    0,
    nodes.findIndex((node) => node.id === activeId)
  );
  const activeNode = nodes[activeIndex] ?? nodes[0];

  useEffect(() => {
    if (!tracing || nodes.length < 2) return undefined;
    const id = window.setInterval(() => {
      setActiveId((current) => {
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
    setActiveId(nodes[wrapped].id);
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
      setActiveId(nodes[index].id);
    }
  };

  const titleId = `blueprint-title-${uid}`;
  const descId = `blueprint-desc-${uid}`;
  const arrowId = `blueprint-arrow-${uid}`;
  const arrowActiveId = `blueprint-arrow-active-${uid}`;

  return (
    <figure className="case-diagram" data-blueprint={slug}>
      <span className="reg-mark reg-tl" aria-hidden="true" />
      <span className="reg-mark reg-tr" aria-hidden="true" />
      <span className="reg-mark reg-bl" aria-hidden="true" />
      <span className="reg-mark reg-br" aria-hidden="true" />

      <figcaption className="blueprint-head">
        <div className="blueprint-head-text">
          <span className="blueprint-label">{t.case.diagram}</span>
          <span className="blueprint-hint">{t.case.diagramNote}</span>
        </div>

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
          viewBox={diagram.viewBox}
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

          {(diagram.annotations ?? []).map((item, idx) =>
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
              <text key={`ann-${idx}`} x={item.x} y={item.y} className="diagram-label">
                {item.text}
              </text>
            )
          )}

          {(diagram.edges ?? []).map((edge, idx) => {
            const isConnected = edge.from === activeNode.id || edge.to === activeNode.id;
            return (
              <g key={`edge-${idx}`}>
                <path
                  d={edge.path}
                  className={`diagram-line${isConnected ? ' is-connected' : ''}`}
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
            const stageX = node.x + (node.narrow ? 12 : 14);
            const titleX = node.x + (node.narrow ? 34 : 38);
            const metaX = node.x + (node.narrow ? 12 : 38);
            const titleY = node.y + (node.narrow ? 20 : 21);
            const stageY = node.y + (node.narrow ? 22 : 23);

            return (
              <g
                key={node.id}
                className={`diagram-group${isActive ? ' is-selected' : ''}${node.key ? ' is-key' : ''}`}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${node.stage} ${node.title}`}
                onClick={() => {
                  setTracing(false);
                  setActiveId(node.id);
                }}
                onMouseEnter={() => {
                  if (!tracing) setActiveId(node.id);
                }}
                onKeyDown={(event) => handleNodeKeyDown(event, index)}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="2"
                  className={`diagram-node${node.key ? ' diagram-node-key' : ''}${isActive ? ' is-active' : ''}`}
                />
                <text x={stageX} y={stageY} className="diagram-stage">
                  {node.stage}
                </text>
                <text x={titleX} y={titleY} className="diagram-title">
                  {node.title}
                </text>
                {node.meta ? (
                  <text x={metaX} y={node.y + 37} className="diagram-meta">
                    {node.meta}
                  </text>
                ) : null}
                {(node.extraLines ?? []).map((line, lineIdx) => (
                  <text
                    key={line}
                    x={metaX}
                    y={node.y + (node.extraLines.length > 3 ? 42 + lineIdx * 22 : 40 + lineIdx * 16)}
                    className="diagram-meta"
                  >
                    {line}
                  </text>
                ))}
                {node.bottomLabel ? (
                  <text x={metaX} y={node.y + node.h - 14} className="diagram-label">
                    {node.bottomLabel}
                  </text>
                ) : null}
              </g>
            );
          })}

          {diagram.sideBox ? (
            <g>
              <rect
                x={diagram.sideBox.x}
                y={diagram.sideBox.y}
                width={diagram.sideBox.w}
                height={diagram.sideBox.h}
                rx="2"
                className="diagram-side"
              />
              <text
                x={diagram.sideBox.x + 14}
                y={diagram.sideBox.y + 20}
                className="diagram-label"
              >
                {diagram.sideBox.label}
              </text>
              {diagram.sideBox.lines.map((line, idx) => (
                <text
                  key={line}
                  x={diagram.sideBox.x + 14}
                  y={diagram.sideBox.y + 38 + idx * 16}
                  className="diagram-meta"
                >
                  {line}
                </text>
              ))}
            </g>
          ) : null}

          {diagram.footerLabel ? (
            <text x="210" y={diagram.footerY ?? 438} className="diagram-label" textAnchor="middle">
              {diagram.footerLabel}
            </text>
          ) : null}
        </svg>
      </div>

      <div className="blueprint-inspector" aria-live="polite">
        <div className="blueprint-inspector-head">
          <span className="blueprint-inspector-stage mono">{activeNode.stage}</span>
          <strong className="blueprint-inspector-title">{activeNode.title}</strong>
          {activeNode.meta ? (
            <span className="blueprint-inspector-meta mono">{activeNode.meta}</span>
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
    </figure>
  );
}
