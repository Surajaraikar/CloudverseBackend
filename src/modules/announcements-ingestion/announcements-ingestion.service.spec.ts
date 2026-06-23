import { Test } from '@nestjs/testing'
import { CloudProvider } from '@prisma/client'
import { AnnouncementsIngestionService } from './announcements-ingestion.service'
import { AnnouncementsFeedRegistry } from './announcements-feed.registry'
import { AnnouncementsFeedFetcherService } from './announcements-feed-fetcher.service'
import { AnnouncementsParserService } from './announcements-parser.service'
import { AnnouncementsRepositoryService } from './announcements-repository.service'

describe('AnnouncementsIngestionService', () => {
  it('ingests a feed with mocked HTTP fetch', async () => {
    const feed = {
      provider: CloudProvider.GCP,
      service: 'compute',
      url: 'https://cloud.google.com/feeds/compute-release-notes.xml',
    }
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
<h4 id="kubernetes_135_is_now_available_in_the_rapid_channel">Kubernetes 1.35 is now available in the Rapid channel</h4>
<p><strong>Generally available</strong>: New VM types.</p>
]]></content>
  </entry>
</feed>`

    const fetcher = {
      fetchFeed: jest.fn().mockResolvedValue({ xml, contentType: 'text/xml' }),
    }
    const repository = {
      upsertAnnouncements: jest.fn().mockResolvedValue({
        inserted: 1,
        updated: 0,
        skipped: 0,
      }),
    }
    const registry = {
      getAllFeeds: jest.fn().mockReturnValue([feed]),
      getFeed: jest.fn().mockReturnValue(feed),
    }

    const moduleRef = await Test.createTestingModule({
      providers: [
        AnnouncementsIngestionService,
        AnnouncementsParserService,
        {
          provide: AnnouncementsFeedFetcherService,
          useValue: fetcher,
        },
        {
          provide: AnnouncementsRepositoryService,
          useValue: repository,
        },
        {
          provide: AnnouncementsFeedRegistry,
          useValue: registry,
        },
      ],
    }).compile()

    const service = moduleRef.get(AnnouncementsIngestionService)
    const result = await service.ingestAllFeeds()

    expect(result).toEqual({ inserted: 1, skipped: 0, errors: 0 })
    expect(fetcher.fetchFeed).toHaveBeenCalledWith(feed)
    expect(repository.upsertAnnouncements).toHaveBeenCalledTimes(1)

    await moduleRef.close()
  })
})
