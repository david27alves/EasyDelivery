"use client";

import {
  ADMIN_NAV_ITEMS,
  isGroupActive,
  isPathActive,
} from "@/config/admin-nav";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "@/app/admin/admin.module.css";

export default function AdminNav() {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const next: Record<string, boolean> = {};
    ADMIN_NAV_ITEMS.forEach((item) => {
      if (item.type === "group" && isGroupActive(pathname, item.children)) {
        next[item.label] = true;
      }
    });
    setOpenGroups((prev) => ({ ...prev, ...next }));
  }, [pathname]);

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <nav className={styles.nav}>
      {ADMIN_NAV_ITEMS.map((item) => {
        if (item.type === "link") {
          const active = isPathActive(pathname, item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
            >
              <Icon fontSize="small" />
              {item.label}
            </Link>
          );
        }

        const groupOpen = openGroups[item.label] ?? false;
        const groupActive = isGroupActive(pathname, item.children);
        const GroupIcon = item.icon;

        return (
          <div key={item.label} className={styles.navGroup}>
            <button
              type="button"
              className={`${styles.navGroupBtn} ${groupActive ? styles.navGroupBtnActive : ""}`}
              onClick={() => toggleGroup(item.label)}
              aria-expanded={groupOpen}
            >
              <span className={styles.navGroupBtnLabel}>
                <GroupIcon fontSize="small" />
                {item.label}
              </span>
              {groupOpen ? (
                <ExpandLessIcon fontSize="small" />
              ) : (
                <ExpandMoreIcon fontSize="small" />
              )}
            </button>

            {groupOpen && (
              <div className={styles.navSubmenu}>
                {item.children.map((child) => {
                  const active = isPathActive(pathname, child.href);
                  const ChildIcon = child.icon;

                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`${styles.navSubLink} ${active ? styles.navSubLinkActive : ""}`}
                    >
                      {ChildIcon && <ChildIcon fontSize="small" />}
                      {child.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
