import React from 'react';

export interface IconProps {
  size?: number;
  className?: string;
}

export const InventoryIcons: Record<string, React.FC<IconProps>> = {
  sql: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Database Block */}
      <rect x="2" y="2" width="12" height="12" fill="#152238" stroke="#3A5B88" strokeWidth="1" />
      <rect x="4" y="4" width="8" height="2" fill="#4B77BE" />
      <rect x="4" y="7" width="8" height="2" fill="#4B77BE" />
      <rect x="4" y="10" width="8" height="2" fill="#78A94B" />
      <rect x="10" y="4" width="1" height="2" fill="#93CE5E" />
      <rect x="10" y="7" width="1" height="2" fill="#93CE5E" />
      <rect x="10" y="10" width="1" height="2" fill="#E8E5D9" />
    </svg>
  ),

  python: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Dual Tone Python Symbol */}
      <rect x="3" y="3" width="6" height="5" fill="#366994" />
      <rect x="5" y="2" width="3" height="2" fill="#366994" />
      <rect x="7" y="3" width="1" height="1" fill="#FFFFFF" />
      <rect x="7" y="8" width="6" height="5" fill="#FFC331" />
      <rect x="8" y="12" width="3" height="2" fill="#FFC331" />
      <rect x="8" y="12" width="1" height="1" fill="#1C1A16" />
      <rect x="5" y="7" width="2" height="2" fill="#366994" />
      <rect x="9" y="7" width="2" height="2" fill="#FFC331" />
    </svg>
  ),

  c: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Iron Ingot stamped with letter C */}
      <rect x="2" y="3" width="12" height="10" fill="#8C9388" stroke="#5E635A" strokeWidth="1" />
      <rect x="3" y="4" width="10" height="2" fill="#D2D6CE" />
      {/* Letter C */}
      <rect x="5" y="6" width="6" height="1" fill="#1C2117" />
      <rect x="5" y="7" width="2" height="2" fill="#1C2117" />
      <rect x="5" y="9" width="6" height="1" fill="#1C2117" />
      <rect x="10" y="7" width="1" height="1" fill="#1C2117" />
    </svg>
  ),

  linux: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Terminal Window with prompt */}
      <rect x="2" y="2" width="12" height="12" fill="#141812" stroke="#3D4A35" strokeWidth="1" />
      <rect x="2" y="2" width="12" height="3" fill="#283322" />
      <rect x="3" y="3" width="1" height="1" fill="#E86C60" />
      <rect x="5" y="3" width="1" height="1" fill="#F0C050" />
      <rect x="7" y="3" width="1" height="1" fill="#78A94B" />
      {/* Prompt >_ */}
      <rect x="4" y="7" width="1" height="1" fill="#78A94B" />
      <rect x="5" y="8" width="1" height="1" fill="#78A94B" />
      <rect x="4" y="9" width="1" height="1" fill="#78A94B" />
      <rect x="7" y="9" width="2" height="1" fill="#93CE5E" />
    </svg>
  ),

  git: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Branching Commit Nodes */}
      <rect x="2" y="2" width="12" height="12" fill="#241B18" stroke="#4D352E" strokeWidth="1" />
      <rect x="4" y="4" width="3" height="3" fill="#E76F51" />
      <rect x="9" y="6" width="3" height="3" fill="#E76F51" />
      <rect x="4" y="9" width="3" height="3" fill="#E76F51" />
      <line x1="5.5" y1="5.5" x2="5.5" y2="10.5" stroke="#E8E5D9" strokeWidth="1" />
      <line x1="5.5" y1="7.5" x2="10.5" y2="7.5" stroke="#E8E5D9" strokeWidth="1" />
    </svg>
  ),

  excel: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Green Spreadsheet Grid */}
      <rect x="2" y="2" width="12" height="12" fill="#10381C" stroke="#236636" strokeWidth="1" />
      <line x1="2" y1="6" x2="14" y2="6" stroke="#489C62" strokeWidth="1" />
      <line x1="2" y1="10" x2="14" y2="10" stroke="#489C62" strokeWidth="1" />
      <line x1="7" y1="2" x2="7" y2="14" stroke="#489C62" strokeWidth="1" />
      {/* Letter X in corner */}
      <rect x="3" y="3" width="3" height="2" fill="#E8E5D9" />
    </svg>
  ),

  plsql: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Database Scroll / Procedure Tablet */}
      <rect x="3" y="2" width="10" height="12" fill="#3B2A18" stroke="#694D2C" strokeWidth="1" />
      <rect x="4" y="4" width="8" height="1" fill="#E5A642" />
      <rect x="4" y="6" width="6" height="1" fill="#C48B30" />
      <rect x="4" y="8" width="7" height="1" fill="#C48B30" />
      {/* Procedure Gear */}
      <rect x="9" y="9" width="3" height="3" fill="#E5A642" />
      <rect x="10" y="10" width="1" height="1" fill="#3B2A18" />
    </svg>
  ),

  aws: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Orange Cloud Conduit */}
      <rect x="2" y="2" width="12" height="12" fill="#241E15" stroke="#4A3B22" strokeWidth="1" />
      <rect x="5" y="5" width="6" height="3" fill="#FF9900" />
      <rect x="4" y="7" width="8" height="3" fill="#FF9900" />
      <rect x="6" y="4" width="4" height="2" fill="#FFB84D" />
      <rect x="4" y="11" width="8" height="1" fill="#FF9900" />
    </svg>
  ),

  snowflake: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Cyan Frost Crystal */}
      <rect x="2" y="2" width="12" height="12" fill="#12252C" stroke="#244E5E" strokeWidth="1" />
      <rect x="7" y="4" width="2" height="8" fill="#4AEDD9" />
      <rect x="4" y="7" width="8" height="2" fill="#4AEDD9" />
      <rect x="5" y="5" width="2" height="2" fill="#7BF7EB" />
      <rect x="9" y="5" width="2" height="2" fill="#7BF7EB" />
      <rect x="5" y="9" width="2" height="2" fill="#7BF7EB" />
      <rect x="9" y="9" width="2" height="2" fill="#7BF7EB" />
      <rect x="7" y="7" width="2" height="2" fill="#FFFFFF" />
    </svg>
  ),

  hadoop: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Yellow Elephant Data Cluster */}
      <rect x="2" y="2" width="12" height="12" fill="#262214" stroke="#524824" strokeWidth="1" />
      <rect x="4" y="5" width="7" height="5" fill="#F0C030" />
      <rect x="10" y="7" width="3" height="4" fill="#F0C030" />
      <rect x="12" y="10" width="1" height="2" fill="#D4A018" />
      <rect x="5" y="10" width="2" height="2" fill="#D4A018" />
      <rect x="8" y="10" width="2" height="2" fill="#D4A018" />
      <rect x="6" y="6" width="1" height="1" fill="#1A1810" />
    </svg>
  ),

  hdfs: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Distributed Storage Matrix */}
      <rect x="2" y="2" width="12" height="12" fill="#13202E" stroke="#254260" strokeWidth="1" />
      <rect x="4" y="4" width="3" height="3" fill="#38BDF8" />
      <rect x="9" y="4" width="3" height="3" fill="#38BDF8" />
      <rect x="4" y="9" width="3" height="3" fill="#38BDF8" />
      <rect x="9" y="9" width="3" height="3" fill="#38BDF8" />
      <rect x="7" y="5" width="2" height="6" fill="#0284C7" />
    </svg>
  ),

  mapreduce: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Compute Shard Split & Merge */}
      <rect x="2" y="2" width="12" height="12" fill="#231930" stroke="#473263" strokeWidth="1" />
      <polygon points="5,4 8,7 5,10" fill="#A855F7" />
      <polygon points="11,4 8,7 11,10" fill="#C084FC" />
      <rect x="7" y="10" width="2" height="3" fill="#7E22CE" />
    </svg>
  ),

  spark: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Amber Spark Energy Core */}
      <rect x="2" y="2" width="12" height="12" fill="#2C1B12" stroke="#5E3820" strokeWidth="1" />
      <polygon points="8,3 10,7 7,7 9,13 5,8 8,8" fill="#F97316" />
      <rect x="7" y="6" width="2" height="3" fill="#FEF08A" />
    </svg>
  ),

  delta: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Tiered Lake Prism Block */}
      <rect x="2" y="2" width="12" height="12" fill="#0E232B" stroke="#1B4657" strokeWidth="1" />
      <polygon points="8,4 12,12 4,12" stroke="#00ADD8" strokeWidth="1" fill="#0369A1" />
      <polygon points="8,6 10,11 6,11" fill="#38BDF8" />
    </svg>
  ),

  databricks: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Crimson Analytics Brick */}
      <rect x="2" y="2" width="12" height="12" fill="#291414" stroke="#572424" strokeWidth="1" />
      <polygon points="8,3 12,6 8,9 4,6" fill="#FF3621" />
      <polygon points="8,7 12,10 8,13 4,10" fill="#DC2626" />
      <polygon points="8,5 10,6.5 8,8 6,6.5" fill="#F87171" />
    </svg>
  ),

  etl: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Hopper Ingestion Funnel */}
      <rect x="2" y="2" width="12" height="12" fill="#1C201A" stroke="#374031" strokeWidth="1" />
      <polygon points="4,4 12,4 9,8 7,8" fill="#6B7280" />
      <rect x="7" y="8" width="2" height="4" fill="#78A94B" />
      <polygon points="6,11 8,13 10,11" fill="#93CE5E" />
    </svg>
  ),

  kafka: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Event Stream Conduit */}
      <rect x="2" y="2" width="12" height="12" fill="#15181C" stroke="#2B323D" strokeWidth="1" />
      <circle cx="8" cy="8" r="3" fill="#38BDF8" />
      <circle cx="4" cy="5" r="1.5" fill="#E8E5D9" />
      <circle cx="4" cy="11" r="1.5" fill="#E8E5D9" />
      <circle cx="12" cy="8" r="1.5" fill="#78A94B" />
      <line x1="4" y1="5" x2="8" y2="8" stroke="#60A5FA" strokeWidth="1" />
      <line x1="4" y1="11" x2="8" y2="8" stroke="#60A5FA" strokeWidth="1" />
      <line x1="8" y1="8" x2="12" y2="8" stroke="#78A94B" strokeWidth="1" />
    </svg>
  ),

  airflow: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Teal Scheduler Propeller */}
      <rect x="2" y="2" width="12" height="12" fill="#122428" stroke="#23464F" strokeWidth="1" />
      <polygon points="8,4 10,7 6,7" fill="#017CEE" />
      <polygon points="12,8 9,10 9,6" fill="#06B6D4" />
      <polygon points="8,12 6,9 10,9" fill="#017CEE" />
      <polygon points="4,8 7,6 7,10" fill="#06B6D4" />
      <circle cx="8" cy="8" r="1.5" fill="#E8E5D9" />
    </svg>
  ),

  powerbi: ({ size = 24, className }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      {/* Yellow Bar Graph Prism */}
      <rect x="2" y="2" width="12" height="12" fill="#262211" stroke="#4F4620" strokeWidth="1" />
      <rect x="4" y="9" width="2" height="4" fill="#F59E0B" />
      <rect x="7" y="6" width="2" height="7" fill="#FBBF24" />
      <rect x="10" y="4" width="2" height="9" fill="#FDE047" />
    </svg>
  ),
};
