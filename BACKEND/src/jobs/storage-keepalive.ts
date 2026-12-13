import cron from 'node-cron'
import { ListObjectsV2Command } from '@aws-sdk/client-s3'
import { config } from '@/config'
import { s3Client } from '@/config/s3'
import logger from '@/utils/logger'

/**
 * Touch Supabase Storage once a day so the free tier project is not paused.
 *
 * Supabase pauses a free project after a week without activity, and a paused
 * project takes every public URL down with it: level and badge art, document
 * images and PDFs. It happened on 13-12-2026. An authenticated list goes
 * through the storage API and queries the project's Postgres, which counts as
 * activity, where anonymous public object reads may be served from cache.
 */
export const pingStorage = async (): Promise<void> => {
  await s3Client.send(
    new ListObjectsV2Command({ Bucket: config.S3_BUCKET_IMAGES, MaxKeys: 1 })
  )
}

export const startStorageKeepaliveJob = () => {
  if (config.NODE_ENV !== 'production') {
    logger.info('Skipping the storage keepalive job outside production')
    return
  }

  logger.info('Scheduling the storage keepalive job daily at 03:00 UTC')

  cron.schedule(
    '0 3 * * *',
    async () => {
      try {
        await pingStorage()
        logger.info('Storage keepalive succeeded')
      } catch (error) {
        logger.error(error, 'Storage keepalive failed')
      }
    },
    { timezone: 'UTC' }
  )
}
