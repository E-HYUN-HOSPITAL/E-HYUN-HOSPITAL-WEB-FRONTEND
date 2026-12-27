import {
  Link as RouterLink,
  useNavigate,
  type LinkProps,
} from "react-router-dom";
import { LANG_PREFIX } from "../i18n";
import { withSlash } from "./path";

/** 내부 링크 — 주소 끝에 "/" 를 자동으로 붙인다 */
export const Link = ({ to, ...rest }: LinkProps) => {
  const navigate = useNavigate();
  // 외국어판 첫 화면: 라우터는 /en 으로 적는데, /en 은 /en/ 으로 넘어가는 주소라
  // 구글이 "리디렉션이 포함된 페이지"로 본다. 주소만 /en/ 로 적고 동작은 그대로 둔다.
  if (LANG_PREFIX && to === "/") {
    const { onClick, children, className, style, lang, title } = rest;
    return (
      <a
        href={`${LANG_PREFIX}/`}
        className={className}
        style={style}
        lang={lang}
        title={title}
        onClick={(e) => {
          onClick?.(e);
          if (
            e.defaultPrevented ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey
          )
            return;
          e.preventDefault();
          navigate("/");
        }}
      >
        {children}
      </a>
    );
  }
  return (
    <RouterLink to={typeof to === "string" ? withSlash(to) : to} {...rest} />
  );
};
