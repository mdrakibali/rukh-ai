import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import type { Button } from "../components/ui/button";
import type { Checkbox } from "../components/ui/checkbox";
import type { Input } from "../components/ui/input";
import type { Textarea } from "../components/ui/textarea";
import type { FormFieldError } from "../utils/form-error";

type FieldChrome = {
  label?: string;
  error?: FormFieldError;
  hint?: string;
};

export type FormInputProps = Omit<
  ComponentProps<typeof Input>,
  "className" | "size"
> &
  FieldChrome & {
    className?: string;
    icon?: LucideIcon;
    rightSlot?: ReactNode;
  };

export type FormTextareaProps = Omit<
  ComponentProps<typeof Textarea>,
  "className"
> &
  FieldChrome & {
    className?: string;
  };

export type FormSelectOption = {
  value: string;
  label: string;
};

export type FormSelectProps = FieldChrome & {
  id?: string;
  name: string;
  options: readonly FormSelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

export type FormCheckboxProps = Omit<
  ComponentProps<typeof Checkbox>,
  "className" | "children"
> &
  FieldChrome & {
    className?: string;
    description?: string;
  };

export type FormAlertProps = {
  variant?: "error" | "success" | "warning" | "info";
  message?: string | null;
  action?: ReactNode;
};

export type SubmitButtonProps = Omit<
  ComponentProps<typeof Button>,
  "children"
> & {
  label?: string;
  pendingLabel?: string;
  pending?: boolean;
};
