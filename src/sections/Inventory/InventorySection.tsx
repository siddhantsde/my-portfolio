import React, { useState } from 'react';
import styles from './InventorySection.module.css';
import { SectionShell } from '../../components/SectionShell/SectionShell';
import { PORTFOLIO_DATA, SkillItem } from '../../data/portfolio';
import { InventoryIcons } from './inventoryIcons';
import { BlockBreak } from '../../components/BlockBreak/BlockBreak';
import { soundEngine } from '../../utils/sound';

export const InventorySection: React.FC = () => {
  const { coreSkills, trainingSkills } = PORTFOLIO_DATA;

  // Combine items for indexed inventory representation
  const allSkills: SkillItem[] = [...coreSkills, ...trainingSkills];

  // Hotbar holds primary 9 active items
  const hotbarItems = allSkills.slice(0, 9);
  // Chest grid holds remaining storage items
  const chestItems = allSkills.slice(9);

  // Selected item (defaults to SQL)
  const [selectedId, setSelectedId] = useState<string>(allSkills[0].id);

  const selectedItem = allSkills.find((item) => item.id === selectedId) || allSkills[0];

  const handleSelect = (id: string) => {
    soundEngine.playClick();
    setSelectedId(id);
  };

  const renderIcon = (iconKey: string, size = 26) => {
    const Component = InventoryIcons[iconKey] || InventoryIcons.sql;
    return <Component size={size} />;
  };

  return (
    <SectionShell
      id="inventory"
      index="04"
      title="INVENTORY"
      tag="CHEST STORAGE // HOTBAR"
    >
      <div className={styles.inventoryContainer}>
        {/* Inventory Window Header */}
        <div className={styles.inventoryHeader}>
          <div className={styles.inventoryTitleGroup}>
            <div className={styles.inventoryChestIcon}>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="3" width="12" height="10" fill="#8A7259" stroke="#5D4B39" strokeWidth="1" />
                <rect x="7" y="6" width="2" height="3" fill="#E8E5D9" />
                <line x1="2" y1="6" x2="14" y2="6" stroke="#463627" strokeWidth="1" />
              </svg>
            </div>
            <h3 className={styles.inventoryTitle}>PLAYER INVENTORY & STORAGE</h3>
          </div>
          <div className={styles.inventoryCapacity}>
            ITEMS: {allSkills.length} / 27 SLOTS
          </div>
        </div>

        {/* Inventory Split View */}
        <div className={styles.inventoryBody}>
          {/* Left Column: Chest Storage + Hotbar Grid */}
          <div className={styles.slotsSection}>
            {/* 1. Main Chest Storage Grid */}
            <div>
              <div className={styles.groupLabel}>
                CURRICULUM REPOSITORY <span>[DATA ENGINEERING SPECIALIZATION]</span>
              </div>
              <div className={styles.chestGrid} role="grid" aria-label="Curriculum Storage Chest">
                {chestItems.map((item, idx) => {
                  const isSelected = item.id === selectedId;
                  return (
                    <div
                      key={item.id}
                      className={`${styles.slot} ${isSelected ? styles.slotActive : ''}`}
                      onClick={() => handleSelect(item.id)}
                      role="gridcell"
                      tabIndex={0}
                      aria-label={`${item.name} (${item.status})`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelect(item.id);
                        }
                      }}
                    >
                      {renderIcon(item.itemIcon, 26)}
                      <span className={styles.slotStackCount}>{10 + idx}</span>

                      {/* Minecraft Floating Tooltip */}
                      <div className={styles.slotTooltip}>
                        <span className={styles.tooltipTitle}>{item.name}</span>
                        <span className={styles.tooltipStatus}>[{item.status}]</span>
                        <span className={styles.tooltipCategory}>Category: {item.category}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Hotbar Grid */}
            <div>
              <div className={styles.groupLabel}>
                EQUIPPED HOTBAR <span>[KEYS 1 - 9]</span>
              </div>
              <div className={styles.hotbarGrid} role="grid" aria-label="Equipped Hotbar">
                {hotbarItems.map((item, idx) => {
                  const isSelected = item.id === selectedId;
                  const isCore = idx < 3;
                  return (
                    <div
                      key={item.id}
                      className={`${styles.slot} ${isSelected ? styles.slotActive : ''}`}
                      onClick={() => handleSelect(item.id)}
                      role="gridcell"
                      tabIndex={0}
                      aria-label={`${item.name} (${item.status})`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelect(item.id);
                        }
                      }}
                    >
                      {isCore && <span className={styles.slotCoreBadge}>★</span>}
                      {renderIcon(item.itemIcon, 26)}
                      <span className={styles.slotStackCount}>{idx + 1}</span>

                      {/* Minecraft Floating Tooltip */}
                      <div className={styles.slotTooltip}>
                        <span className={styles.tooltipTitle}>{item.name}</span>
                        <span className={styles.tooltipStatus}>[{item.status}]</span>
                        <span className={styles.tooltipCategory}>{item.category}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Dedicated Item Inspection Area */}
          <div className={styles.inspectionPanel} aria-live="polite">
            <div className={styles.inspectionHeader}>
              {/* Interactive Breakable Item Preview Frame */}
              <BlockBreak
                maxStages={4}
                particleColors={['#78A94B', '#93CE5E', '#E8E5D9', '#2E3D24']}
                showHint={false}
              >
                <div className={styles.itemPreviewBox} title="Click to test mine this item!">
                  {renderIcon(selectedItem.itemIcon, 36)}
                </div>
              </BlockBreak>

              <div className={styles.inspectionMeta}>
                <h4 className={styles.itemName}>{selectedItem.name}</h4>
                <span className={styles.itemDomain}>DOMAIN: {selectedItem.category}</span>
              </div>
            </div>

            {/* Proficiency Status Badge */}
            <div className={styles.proficiencyBadgeRow}>
              {selectedItem.status === 'Advanced' ? (
                <span className={styles.badgeAdvanced}>PROFICIENCY: ADVANCED</span>
              ) : selectedItem.status === 'Intermediate' ? (
                <span className={styles.badgeIntermediate}>PROFICIENCY: INTERMEDIATE</span>
              ) : (
                <span className={styles.badgeTraining}>STATUS: TRAINING / LEARNING</span>
              )}
            </div>

            {/* Technical Lore & Description */}
            <div className={styles.itemLoreBox}>
              <span className={styles.itemLoreTitle}>ITEM PROPERTIES</span>
              <p className={styles.itemDesc}>{selectedItem.description}</p>
            </div>

            {/* Curriculum context note */}
            <div className={styles.curriculumContextNote}>
              {selectedItem.status === 'Training / Learning' ? (
                <span>
                  Part of the active Data Engineering specialization and Big Data curriculum at REGex Software.
                </span>
              ) : (
                <span>
                  Verified core competency developed through coursework, independent builds, and problem solving.
                </span>
              )}
            </div>

            {/* Actions */}
            <div className={styles.inspectionActions}>
              <button
                type="button"
                className={styles.mineButton}
                onClick={() => soundEngine.playBlockHit(2)}
              >
                <span>⚒ INSPECT MATERIAL</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
};
