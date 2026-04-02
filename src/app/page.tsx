"use client"

import { useState } from "react"
import { Globe } from "@/components/ui/cobe-globe"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  CloudRain,
  Sun,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  Gauge,
  Zap,
  MapPin,
  Brain,
  Sparkles,
  TrendingUp,
  CloudSun,
  Snowflake,
  Cloud,
} from "lucide-react"

interface CityWeather {
  id: string
  name: string
  country: string
  location: [number, number]
  temp: number
  feelsLike: number
  condition: string
  icon: React.ReactNode
  humidity: number
  windSpeed: number
  visibility: number
  pressure: number
  aiInsight: string
  severity: "calm" | "moderate" | "severe"
}

const cities: CityWeather[] = [
  {
    id: "sf",
    name: "San Francisco",
    country: "US",
    location: [37.7595, -122.4367],
    temp: 16,
    feelsLike: 14,
    condition: "Fog",
    icon: <Cloud className="h-5 w-5" />,
    humidity: 82,
    windSpeed: 18,
    visibility: 4,
    pressure: 1013,
    aiInsight: "Marine layer expected to burn off by noon. UV index will spike to 7 by 2pm — sunscreen recommended.",
    severity: "calm",
  },
  {
    id: "nyc",
    name: "New York",
    country: "US",
    location: [40.7128, -74.006],
    temp: 22,
    feelsLike: 24,
    condition: "Partly Cloudy",
    icon: <CloudSun className="h-5 w-5" />,
    humidity: 58,
    windSpeed: 12,
    visibility: 16,
    pressure: 1018,
    aiInsight: "Warm front approaching from the southwest. Thunderstorm probability rises to 65% after 6pm.",
    severity: "moderate",
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "JP",
    location: [35.6762, 139.6503],
    temp: 28,
    feelsLike: 32,
    condition: "Humid",
    icon: <Droplets className="h-5 w-5" />,
    humidity: 91,
    windSpeed: 6,
    visibility: 10,
    pressure: 1006,
    aiInsight: "Tsuyu season moisture building. AI models predict 40mm rainfall within the next 18 hours. Flash flood watch in low-lying areas.",
    severity: "severe",
  },
  {
    id: "london",
    name: "London",
    country: "UK",
    location: [51.5074, -0.1278],
    temp: 14,
    feelsLike: 12,
    condition: "Rainy",
    icon: <CloudRain className="h-5 w-5" />,
    humidity: 76,
    windSpeed: 22,
    visibility: 8,
    pressure: 1002,
    aiInsight: "Low pressure system stalling over the North Sea. Intermittent rain through Thursday. Wind gusts up to 45 km/h expected.",
    severity: "moderate",
  },
  {
    id: "sydney",
    name: "Sydney",
    country: "AU",
    location: [-33.8688, 151.2093],
    temp: 21,
    feelsLike: 20,
    condition: "Sunny",
    icon: <Sun className="h-5 w-5" />,
    humidity: 45,
    windSpeed: 14,
    visibility: 25,
    pressure: 1022,
    aiInsight: "High pressure ridge maintaining clear skies. Bushfire risk index elevated at 3.2 — dry easterly winds forecast for the weekend.",
    severity: "calm",
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "AE",
    location: [25.2048, 55.2708],
    temp: 42,
    feelsLike: 46,
    condition: "Extreme Heat",
    icon: <Thermometer className="h-5 w-5" />,
    humidity: 28,
    windSpeed: 8,
    visibility: 12,
    pressure: 1008,
    aiInsight: "Heat index at dangerous levels. AI thermal models show ground temperatures exceeding 60°C. Outdoor exposure limited to 15 min.",
    severity: "severe",
  },
  {
    id: "paris",
    name: "Paris",
    country: "FR",
    location: [48.8566, 2.3522],
    temp: 18,
    feelsLike: 17,
    condition: "Clear",
    icon: <Sun className="h-5 w-5" />,
    humidity: 52,
    windSpeed: 10,
    visibility: 20,
    pressure: 1020,
    aiInsight: "Anticyclonic conditions providing stable weather through the week. Pollen count high — allergy sufferers take precautions.",
    severity: "calm",
  },
  {
    id: "capetown",
    name: "Cape Town",
    country: "ZA",
    location: [-33.9249, 18.4241],
    temp: 12,
    feelsLike: 8,
    condition: "Windy",
    icon: <Wind className="h-5 w-5" />,
    humidity: 68,
    windSpeed: 38,
    visibility: 18,
    pressure: 1010,
    aiInsight: "Cold front passing through. Wind chill bringing apparent temperature to 5°C. Cape Doctor winds clearing air quality to excellent.",
    severity: "moderate",
  },
  {
    id: "reykjavik",
    name: "Reykjavik",
    country: "IS",
    location: [64.1466, -21.9426],
    temp: 2,
    feelsLike: -3,
    condition: "Snow",
    icon: <Snowflake className="h-5 w-5" />,
    humidity: 88,
    windSpeed: 28,
    visibility: 3,
    pressure: 998,
    aiInsight: "Polar vortex fragment causing unusual late-season snowfall. 15cm accumulation predicted. Aurora borealis probability 78% tonight.",
    severity: "severe",
  },
]

const arcs = [
  {
    id: "sf-tokyo",
    from: [37.7595, -122.4367] as [number, number],
    to: [35.6762, 139.6503] as [number, number],
    label: "Pacific Storm Track",
  },
  {
    id: "nyc-london",
    from: [40.7128, -74.006] as [number, number],
    to: [51.5074, -0.1278] as [number, number],
    label: "Atlantic Jet Stream",
  },
  {
    id: "capetown-sydney",
    from: [-33.9249, 18.4241] as [number, number],
    to: [-33.8688, 151.2093] as [number, number],
  },
]

function severityColor(s: CityWeather["severity"]) {
  if (s === "severe") return "destructive" as const
  if (s === "moderate") return "secondary" as const
  return "outline" as const
}

function severityLabel(s: CityWeather["severity"]) {
  if (s === "severe") return "Severe"
  if (s === "moderate") return "Moderate"
  return "Calm"
}

export default function Home() {
  const [selected, setSelected] = useState<CityWeather>(cities[0])

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-semibold text-lg tracking-tight">AtmosAI</span>
            </div>
            <Badge variant="outline" className="text-xs font-mono">
              v2.4
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="font-mono text-xs">9 stations live</span>
            </div>
            <Separator orientation="vertical" className="h-4 hidden sm:block" />
            <span className="font-mono text-xs hidden sm:block">
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Hero section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              AI-Powered Global Weather Intelligence
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            Real-time weather monitoring
          </h1>
          <p className="text-muted-foreground max-w-xl">
            Machine learning models analyzing satellite imagery, sensor networks, and
            atmospheric data across 9 global stations.
          </p>
        </div>

        {/* Globe + Selected City Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Globe */}
          <Card className="overflow-hidden">
            <CardContent className="p-0 flex items-center justify-center">
              <div className="w-full max-w-md mx-auto p-4">
                <Globe
                  markers={cities.map((c) => ({
                    id: c.id,
                    location: c.location,
                    label: c.name,
                  }))}
                  arcs={arcs}
                  dark={1}
                  baseColor={[0.15, 0.15, 0.18]}
                  markerColor={[0.4, 0.6, 1]}
                  arcColor={[0.3, 0.5, 0.9]}
                  glowColor={[0.08, 0.08, 0.12]}
                  mapBrightness={4}
                  speed={0.002}
                />
              </div>
            </CardContent>
          </Card>

          {/* Selected city detail */}
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-muted">
                      {selected.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{selected.name}</CardTitle>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{selected.country}</span>
                        <span className="font-mono text-xs">
                          {selected.location[0].toFixed(2)}°, {selected.location[1].toFixed(2)}°
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={severityColor(selected.severity)}>
                    {severityLabel(selected.severity)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-bold font-mono tracking-tighter">
                    {selected.temp}°
                  </span>
                  <span className="text-muted-foreground text-sm">
                    Feels like {selected.feelsLike}°C
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{selected.condition}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Droplets className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Humidity</span>
                    <span className="ml-auto font-mono">{selected.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Wind className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Wind</span>
                    <span className="ml-auto font-mono">{selected.windSpeed} km/h</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Eye className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Visibility</span>
                    <span className="ml-auto font-mono">{selected.visibility} km</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Gauge className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Pressure</span>
                    <span className="ml-auto font-mono">{selected.pressure} hPa</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Insight */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary/10 shrink-0 mt-0.5">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">AI Forecast Insight</span>
                      <Badge variant="outline" className="text-[10px] font-mono py-0 h-4">
                        GPT-5.4
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selected.aiInsight}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* City Grid */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-lg font-semibold">Global Stations</h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Click to inspect
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {cities.map((city) => (
              <button
                key={city.id}
                onClick={() => setSelected(city)}
                className={`text-left rounded-lg border p-4 transition-all hover:bg-muted/50 ${
                  selected.id === city.id
                    ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                    : "border-border"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {city.icon}
                    <span className="font-medium text-sm">{city.name}</span>
                  </div>
                  <Badge variant={severityColor(city.severity)} className="text-[10px]">
                    {severityLabel(city.severity)}
                  </Badge>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono tracking-tight">
                    {city.temp}°
                  </span>
                  <span className="text-xs text-muted-foreground">{city.condition}</span>
                </div>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Droplets className="h-3 w-3" />
                    {city.humidity}%
                  </span>
                  <span className="flex items-center gap-1">
                    <Wind className="h-3 w-3" />
                    {city.windSpeed} km/h
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Zap className="h-3.5 w-3.5" />
            <span>AtmosAI — AI-powered weather intelligence</span>
          </div>
          <div className="flex items-center gap-4 font-mono">
            <span>Satellite refresh: 15 min</span>
            <Separator orientation="vertical" className="h-3" />
            <span>Model: GPT-5.4 + ERA5</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
