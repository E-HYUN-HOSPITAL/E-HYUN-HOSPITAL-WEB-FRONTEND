import { Link as RouterLink, type LinkProps } from "react-router-dom";
import { withSlash } from "./path";

/** 내부 링크 — 주소 끝에 "/" 를 자동으로 붙인다 */
export const Link = ({ to, ...rest }: LinkProps) => (
  <RouterLink to={typeof to === "string" ? withSlash(to) : to} {...rest} />
);
