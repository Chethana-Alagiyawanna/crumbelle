"use client";

import {
  AccountSection,
} from "./account-section";

import {
  AccountSettingRow,
} from "./account-setting-row";

import type {
  AccountSettingsSectionProps,
} from "./types";

export function AccountSettingsSection({
  title,
  description,
  icon,
  settings,
  className,
}: AccountSettingsSectionProps) {
  return (
    <AccountSection
      title={title}
      description={description}
      icon={icon}
      className={className}
      contentClassName="py-1 sm:py-1"
    >
      {settings.length === 0 ? (
        <p className="py-5 text-sm text-text-muted">
          No settings are currently available.
        </p>
      ) : (
        <div className="divide-y divide-border-light">
          {settings.map((setting) => (
            <AccountSettingRow
              key={setting.id}
              setting={setting}
            />
          ))}
        </div>
      )}
    </AccountSection>
  );
}