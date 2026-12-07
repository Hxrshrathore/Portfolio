import {
  getDailyPageViews,
  getUTMStats,
  getDeviceStats,
  getTopContent,
  getGeoStats,
  getAvailablePaths,
} from "@/app/actions/admin"
import AnalyticsDashboardClient from "@/components/admin/analytics-dashboard-client"

export const revalidate = 0 // dynamically rendered

export default async function AdminAnalyticsPage() {
  // Fetch initial 30 days data in parallel with safe error fallbacks
  const [views, utm, devices, content, geo, availablePaths] = await Promise.all([
    getDailyPageViews(30),
    getUTMStats(30),
    getDeviceStats(30),
    getTopContent(30),
    getGeoStats(30),
    getAvailablePaths(),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Analytics</h1>
        <p className="text-sm text-neutral-400">
          Heavy self-hosted tracking details showing UTM attribution, screen specifications, geolocations, and click mapping.
        </p>
      </div>

      <AnalyticsDashboardClient
        initialViews={views}
        initialUTM={utm}
        initialDevices={devices}
        initialContent={content}
        initialGeo={geo}
        availablePaths={availablePaths}
      />
    </div>
  )
}
