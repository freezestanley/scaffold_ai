import { Button } from "antd";
import type { ButtonProps } from "antd";
import type { PropsWithChildren } from "react";

export type PermissionButtonProps = PropsWithChildren<
  ButtonProps & {
    allowed?: boolean;
  }
>;

export function PermissionButton({
  allowed = true,
  children,
  ...buttonProps
}: PermissionButtonProps) {
  if (!allowed) {
    return null;
  }

  return <Button {...buttonProps}>{children}</Button>;
}
