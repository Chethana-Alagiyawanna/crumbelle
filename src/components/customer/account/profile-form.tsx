"use client";

import { useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  Save,
} from "lucide-react";

import {
  Input,
} from "@/components/ui/input";

import {
  Button,
} from "@/components/ui/button";

import {
  AccountSection,
} from "./account-section";

import {
  validateProfileForm,
} from "./account-utils";

import type {
  ProfileFormProps,
  CustomerProfileFormData,
  CustomerProfileErrors,
} from "./types";

export function ProfileForm({
  customer,
  value,
  errors = {},
  isSaving = false,
  disabled = false,
  onChange,
  onSubmit,
  onCancel,
  className,
}: ProfileFormProps) {
  const [localErrors, setLocalErrors] =
    useState<CustomerProfileErrors>({});

  const isDisabled =
    disabled || isSaving;

  const combinedErrors = {
    ...localErrors,
    ...errors,
  };

  function updateField(
    field: keyof CustomerProfileFormData,
    fieldValue: string
  ) {
    setLocalErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    onChange({
      ...value,
      [field]: fieldValue,
    });
  }

  return (
    <AccountSection
      title="Edit Personal Information"
      description="Keep your account information up to date."
      icon={UserRound}
      className={className}
    >
      <form
        noValidate
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();

          if (isDisabled) {
            return;
          }

          const result =
            validateProfileForm(value);

          setLocalErrors(result.errors);

          if (result.isValid) {
            onSubmit(result.data);
          }
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="First Name"
            name="firstName"
            autoComplete="given-name"
            value={value.firstName}
            required
            maxLength={60}
            disabled={isDisabled}
            error={combinedErrors.firstName}
            onChange={(event) =>
              updateField(
                "firstName",
                event.target.value
              )
            }
          />

          <Input
            label="Last Name"
            name="lastName"
            autoComplete="family-name"
            value={value.lastName}
            required
            maxLength={60}
            disabled={isDisabled}
            error={combinedErrors.lastName}
            onChange={(event) =>
              updateField(
                "lastName",
                event.target.value
              )
            }
          />
        </div>

        <Input
          label="Email Address"
          type="email"
          value={customer.email}
          readOnly
          leftIcon={
            <Mail className="h-4 w-4" />
          }
          helperText="Email changes require separate verification."
        />

        <Input
          label="Phone Number"
          type="tel"
          name="phone"
          autoComplete="tel"
          value={value.phone}
          maxLength={25}
          disabled={isDisabled}
          leftIcon={
            <Phone className="h-4 w-4" />
          }
          placeholder="+94 7X XXX XXXX"
          error={combinedErrors.phone}
          onChange={(event) =>
            updateField(
              "phone",
              event.target.value
            )
          }
        />

        <div className="flex flex-wrap justify-end gap-3 border-t border-border-light pt-5">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              disabled={isSaving}
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}

          <Button
            type="submit"
            disabled={isDisabled}
            isLoading={isSaving}
          >
            <Save className="h-4 w-4" />

            Save Changes
          </Button>
        </div>
      </form>
    </AccountSection>
  );
}