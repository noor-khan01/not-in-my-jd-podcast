import { describe, expect, it } from "vitest";
import { escapeHtml, firstWord, guestReplyEmail, welcomeEmail } from "./email.server";

describe("emails", () => {
  it("escapes visitor input", () => {
    expect(escapeHtml(`<b>"x"&'y'</b>`)).toBe("&lt;b&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/b&gt;");
    expect(welcomeEmail("<script>", "t").html).not.toContain("<script>");
  });
  it("uses the first word of the full name for guests", () => {
    expect(firstWord("  Noor Khan ")).toBe("Noor");
    expect(guestReplyEmail("Noor").text.startsWith("Hi Noor,")).toBe(true);
  });
});
