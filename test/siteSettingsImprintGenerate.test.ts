import { describe, expect, it } from "bun:test"
import { siteSettingsDefaults } from "../src/demos/modules/cms/views/site-settings/siteSettingsDefaults.js"
import { siteSettingsImprintGenerate } from "../src/demos/modules/cms/views/site-settings/siteSettingsImprintGenerate.js"

describe("siteSettingsImprintGenerate", () => {
  it("escapes company and contact values in generated HTML", () => {
    const settings = structuredClone(siteSettingsDefaults)
    settings.company.name = `<script>alert('x')</script> & "Co"`
    settings.contact.email = "a&b@example.com"
    const html = siteSettingsImprintGenerate(settings)
    expect(html).toContain("&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt; &amp; &quot;Co&quot;")
    expect(html).toContain("a&amp;b@example.com")
    expect(html).not.toContain("<script>")
  })
})
