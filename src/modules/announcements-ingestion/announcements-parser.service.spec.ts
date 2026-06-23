import { CloudProvider } from '@prisma/client'
import { AnnouncementsParserService } from './announcements-parser.service'

describe('AnnouncementsParserService', () => {
  const parser = new AnnouncementsParserService()

  it('parses GCP Atom feed entries', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>tag:google.com,2016:compute-release-notes</id>
  <title>Compute Engine - Release notes</title>
  <updated>2025-12-19T00:00:00-08:00</updated>
  <entry>
    <title>December 19, 2025</title>
    <id>tag:google.com,2016:compute-release-notes#December_19_2025</id>
    <updated>2025-12-19T00:00:00-08:00</updated>
    <link rel="alternate" href="https://docs.cloud.google.com/compute/docs/release-notes#December_19_2025"/>
    <content type="html"><![CDATA[
<h3>Announcement</h3>
<h4 id="kubernetes_135_is_now_available_in_the_rapid_channel">Kubernetes 1.35 is now available in the Rapid channel</h4>
<p><strong>Generally available</strong>: New VM types.</p>
]]></content>
  </entry>
</feed>`
    const result = parser.parseFeed(
      {
        provider: CloudProvider.GCP,
        service: 'compute',
        url: 'https://cloud.google.com/feeds/compute-release-notes.xml',
      },
      xml,
    )

    expect(result.errors).toBe(0)
    expect(result.items).toHaveLength(1)
    const item = result.items[0]
    expect(item.provider).toBe(CloudProvider.GCP)
    expect(item.service).toBe('compute')
    expect(item.title).toBe(
      'Kubernetes 1.35 is now available in the Rapid channel',
    )
    expect(item.type).toBe('announcement')
    expect(item.url).toBe(
      'https://docs.cloud.google.com/compute/docs/release-notes#December_19_2025',
    )
    expect(item.rawId).toBe(
      'tag:google.com,2016:compute-release-notes#December_19_2025',
    )
    expect(item.publishedAt.toISOString()).toBe(
      new Date('2025-12-19T00:00:00-08:00').toISOString(),
    )
    expect(item.summary).toContain('Generally available')
    expect(item.summary).not.toMatch(/<p>/)
  })

  it('parses AWS RSS feed entries', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Recent Announcements</title>
    <item>
      <guid isPermaLink="false">abc123</guid>
      <title>AWS WAF is now available</title>
      <description>&lt;p&gt;Starting today, AWS WAF is available in the AWS Asia Pacific (New Zealand) Region.&lt;/p&gt;</description>
      <pubDate>Tue, 30 Dec 2025 18:00:00 GMT</pubDate>
      <link>https://aws.amazon.com/about-aws/whats-new/2025/12/aws-waf-asia-pacific-new-zealand-region/</link>
    </item>
  </channel>
</rss>`
    const result = parser.parseFeed(
      {
        provider: CloudProvider.AWS,
        service: 'aws-whatsnew',
        url: 'https://aws.amazon.com/about-aws/whats-new/recent/feed/',
      },
      xml,
    )

    expect(result.errors).toBe(0)
    expect(result.items).toHaveLength(1)
    const item = result.items[0]
    expect(item.provider).toBe(CloudProvider.AWS)
    expect(item.service).toBe('aws-whatsnew')
    expect(item.rawId).toBe('abc123')
    expect(item.summary).toBe(
      'Starting today, AWS WAF is available in the AWS Asia Pacific (New Zealand) Region.',
    )
  })

  it('parses Azure RSS entries and falls back to updated timestamp', () => {
    const xml = `<?xml version="1.0" encoding="utf-8"?>
<rss xmlns:a10="http://www.w3.org/2005/Atom" version="2.0">
  <channel>
    <title>Azure service updates</title>
    <item>
      <guid isPermaLink="false">536560</guid>
      <link>https://azure.microsoft.com/updates?id=536560</link>
      <category>Launched</category>
      <title>[Launched] Generally Available: Zonal placement for Azure file shares Azure Files Premium LRS in select regions.</title>
      <description>Short description.</description>
      <a10:updated>2025-12-31T21:00:35Z</a10:updated>
    </item>
  </channel>
</rss>`
    const result = parser.parseFeed(
      {
        provider: CloudProvider.AZURE,
        service: 'azure-updates',
        url: 'https://www.microsoft.com/releasecommunications/api/v2/Azure/rss',
      },
      xml,
    )

    expect(result.errors).toBe(0)
    expect(result.items).toHaveLength(1)
    const item = result.items[0]
    expect(item.rawId).toBe('536560')
    expect(item.title).toBe(
      'Zonal placement for Azure file shares Azure Files Premium LRS in select regions.',
    )
    expect(item.type).toBe('general_availability')
    expect(item.publishedAt.toISOString()).toBe(
      new Date('2025-12-31T21:00:35Z').toISOString(),
    )
  })

  it('falls back to link when RSS guid is missing', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <item>
      <title>Test Announcement</title>
      <link>https://example.com/announcements/test</link>
      <pubDate>Fri, 02 Jan 2026 07:09:01 GMT</pubDate>
      <description>&lt;p&gt;Example&lt;/p&gt;</description>
    </item>
  </channel>
</rss>`

    const result = parser.parseFeed(
      {
        provider: CloudProvider.AWS,
        service: 'aws-whatsnew',
        url: 'https://aws.amazon.com/about-aws/whats-new/recent/feed/',
      },
      xml,
    )

    expect(result.errors).toBe(0)
    expect(result.items).toHaveLength(1)
    expect(result.items[0].rawId).toBe(
      'https://example.com/announcements/test',
    )
  })
})
