import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SiteFooter from "./SiteFooter";

describe("SiteFooter", () => {
  it("고객센터 전화번호와 운영 시간을 화면에 표시한다", () => {
    const html = renderToStaticMarkup(<SiteFooter />);
    expect(html).toContain("1588-0000");
    expect(html).toContain("평일 10:00~18:00");
  });
});
