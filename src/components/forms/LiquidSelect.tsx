"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Plus, Check } from "lucide-react";
import { INTEREST_OPTIONS, InterestOption } from "@/config/site";

export function LiquidSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: InterestOption) => void;
}) {
  const [open, setOpen] = useState(false);
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setCustomMode(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setCustomMode(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleSelect = (option: string) => {
    onChange(option as InterestOption);
    setOpen(false);
    setCustomMode(false);
    triggerRef.current?.blur();
  };

  const handleAddCustom = () => {
    const trimmed = customText.trim();
    if (!trimmed) return;
    onChange(trimmed as InterestOption);
    setCustomText("");
    setCustomMode(false);
    setOpen(false);
    triggerRef.current?.blur();
  };

  return (
    <div className={`glass-select ${open ? "is-open" : ""}`} ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="glass-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{value}</span>
        <ChevronDown className="glass-select-chevron w-[18px] h-[18px]" />
      </button>

      {open && (
        <div
          className="glass-select-menu"
          role="listbox"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          style={{
            maxHeight: "260px",
            overflowY: "auto",
            overscrollBehavior: "contain",
            opacity: 1,
            pointerEvents: "auto",
            transform: "translateY(0) scale(1)",
          }}
        >
          {INTEREST_OPTIONS.map((option) => (
            <div
              key={option}
              role="option"
              tabIndex={0}
              aria-selected={value === option}
              className={`glass-select-option ${value === option ? "is-selected" : ""}`}
              onClick={() => handleSelect(option)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelect(option);
                }
              }}
            >
              <span>{option}</span>
              {value === option && <Check className="w-4 h-4 shrink-0" />}
            </div>
          ))}

          {/* Custom User Option Section */}
          <div
            style={{
              borderTop: "1px solid rgba(17, 17, 17, 0.1)",
              marginTop: "6px",
              paddingTop: "8px",
            }}
          >
            {!customMode ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCustomMode(true);
                }}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 14px",
                  borderRadius: "12px",
                  fontSize: "13.5px",
                  fontWeight: 700,
                  color: "var(--rust-dark)",
                  background: "rgba(217, 84, 30, 0.1)",
                }}
              >
                <Plus className="w-4 h-4" />
                <span>Add your own option...</span>
              </button>
            ) : (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{ display: "flex", gap: "8px", padding: "4px" }}
              >
                <input
                  type="text"
                  autoFocus
                  maxLength={110}
                  suppressHydrationWarning
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustom();
                    }
                  }}
                  placeholder="Type your requirement..."
                  style={{
                    flex: 1,
                    padding: "8px 12px",
                    borderRadius: "10px",
                    border: "1px solid var(--rust)",
                    background: "#FFFFFF",
                    fontSize: "13.5px",
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddCustom}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "10px",
                    background: "var(--rust)",
                    color: "#FFFFFF",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  Add
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}