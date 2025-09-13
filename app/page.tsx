"use client"

import { useState } from "react"
import {
  Calendar,
  Clock,
  MapPin,
  Plus,
  MoreVertical,
  X,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const events = [
  {
    id: 1,
    title: "Morning Training Session",
    type: "Training",
    date: "Jan 15, 2024",
    time: "09:00 - 11:00",
    location: "Main Field",
    description: "Endurance and agility training",
    attendance: {
      present: [
        { playerId: "P001", timestamp: "2024-01-15T09:05:00Z" },
        { playerId: "P003", timestamp: "2024-01-15T09:02:00Z" },
        { playerId: "P005", timestamp: "2024-01-15T09:08:00Z" },
        { playerId: "P007", timestamp: "2024-01-15T09:01:00Z" },
      ],
      absent: ["P002", "P004", "P006"],
      total: 7,
    },
  },
  {
    id: 2,
    title: "Championship Match",
    type: "Match",
    date: "Jan 18, 2024",
    time: "15:00 - 17:00",
    location: "Stadium A",
    description: "Quarter-final match vs Eagles",
    attendance: {
      present: [
        { playerId: "P001", timestamp: "2024-01-18T14:45:00Z" },
        { playerId: "P002", timestamp: "2024-01-18T14:50:00Z" },
        { playerId: "P003", timestamp: "2024-01-18T14:48:00Z" },
        { playerId: "P004", timestamp: "2024-01-18T14:52:00Z" },
        { playerId: "P005", timestamp: "2024-01-18T14:47:00Z" },
      ],
      absent: ["P006", "P007"],
      total: 7,
    },
  },
  {
    id: 3,
    title: "Team Strategy Meeting",
    type: "Training",
    date: "Jan 20, 2024",
    time: "14:00 - 15:30",
    location: "Conference Room",
    description: "Tactical discussion and game plan",
    attendance: {
      present: [],
      absent: [],
      total: 7,
    },
  },
  {
    id: 4,
    title: "Friendly Match",
    type: "Match",
    date: "Jan 22, 2024",
    time: "10:00 - 12:00",
    location: "Training Ground",
    description: "Practice match with local team",
    attendance: {
      present: [],
      absent: [],
      total: 7,
    },
  },
]

const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1)
const eventDates = [9, 15, 18, 20, 22, 25, 28]

const formatTimestamp = (timestamp: string) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
}

export default function SportsCoachDashboard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [attendanceEventId, setAttendanceEventId] = useState<number | null>(null)
  const [attendanceInput, setAttendanceInput] = useState("")
  const [viewAttendanceEventId, setViewAttendanceEventId] = useState<number | null>(null)
  const [calendarView, setCalendarView] = useState<"day" | "week" | "month">("month")
  const [currentMonth, setCurrentMonth] = useState(0) // 0 = January

  const handleAttendanceSubmit = (eventId: number) => {
    if (attendanceInput.trim()) {
      const timestamp = new Date().toISOString()
      console.log(`[v0] Recording attendance for event ${eventId}, player: ${attendanceInput}, timestamp: ${timestamp}`)
      // Here you would typically update the events state with the new attendance including timestamp
      setAttendanceInput("")
    }
  }

  const getAttendancePercentage = (event: (typeof events)[0]) => {
    if (event.attendance.total === 0) return 0
    const presentCount =
      Array.isArray(event.attendance.present) &&
      event.attendance.present.length > 0 &&
      typeof event.attendance.present[0] === "object"
        ? event.attendance.present.length
        : event.attendance.present.length
    return Math.round((presentCount / event.attendance.total) * 100)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Events List */}
        <div className="lg:col-span-1">
          <Card className="glass-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Upcoming Events
              </CardTitle>
              <p className="text-sm text-muted-foreground">Don't miss schedule</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="glass p-4 rounded-lg border border-border/30 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${event.type === "Training" ? "bg-blue-500" : "bg-red-500"}`}
                      />
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          event.type === "Training" ? "bg-blue-500/20 text-blue-400" : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {event.type}
                      </span>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-primary"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="glass-modal border-border/50" align="end">
                        <DropdownMenuItem
                          onClick={() => setAttendanceEventId(event.id)}
                          className="text-foreground hover:bg-primary/10 cursor-pointer"
                        >
                          <Users className="h-4 w-4 mr-2" />
                          Take Attendance
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setViewAttendanceEventId(event.id)}
                          className="text-foreground hover:bg-primary/10 cursor-pointer"
                        >
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Attendance Details
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <h3 className="font-semibold text-foreground mb-1 text-balance">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{event.description}</p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {event.time}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {event.location}
                  </div>

                  {attendanceEventId === event.id && (
                    <div className="mt-3 p-3 glass rounded-lg border border-primary/30">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Take Attendance</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setAttendanceEventId(null)}
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter Player ID"
                          value={attendanceInput}
                          onChange={(e) => setAttendanceInput(e.target.value)}
                          className="glass border-border/50 bg-input text-foreground placeholder:text-muted-foreground text-sm"
                          onKeyPress={(e) => e.key === "Enter" && handleAttendanceSubmit(event.id)}
                        />
                        <Button
                          size="sm"
                          onClick={() => handleAttendanceSubmit(event.id)}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          Record
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card className="glass-card border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentMonth(Math.max(0, currentMonth - 1))}
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <CardTitle className="text-primary font-bold">
                    {
                      [
                        "January",
                        "February",
                        "March",
                        "April",
                        "May",
                        "June",
                        "July",
                        "August",
                        "September",
                        "October",
                        "November",
                        "December",
                      ][currentMonth]
                    }{" "}
                    2024
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentMonth(Math.min(11, currentMonth + 1))}
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant={calendarView === "day" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCalendarView("day")}
                    className={
                      calendarView === "day"
                        ? "bg-primary text-primary-foreground"
                        : "glass border-border/50 text-muted-foreground hover:bg-primary/10 bg-transparent"
                    }
                  >
                    Day
                  </Button>
                  <Button
                    variant={calendarView === "week" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCalendarView("week")}
                    className={
                      calendarView === "week"
                        ? "bg-primary text-primary-foreground"
                        : "glass border-border/50 text-muted-foreground hover:bg-primary/10 bg-transparent"
                    }
                  >
                    Week
                  </Button>
                  <Button
                    variant={calendarView === "month" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCalendarView("month")}
                    className={
                      calendarView === "month"
                        ? "bg-primary text-primary-foreground"
                        : "glass border-border/50 text-muted-foreground hover:bg-primary/10 bg-transparent"
                    }
                  >
                    Month
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {calendarView === "month" && (
                <>
                  <div className="grid grid-cols-7 gap-2 mb-4">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                      <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-2">
                    {calendarDays.map((day) => {
                      const hasEvent = eventDates.includes(day)
                      const isSelected = selectedDate === day

                      return (
                        <button
                          key={day}
                          onClick={() => setSelectedDate(day)}
                          className={`
                            aspect-square p-2 rounded-lg text-sm font-medium transition-all
                            ${
                              isSelected
                                ? "bg-primary text-primary-foreground"
                                : hasEvent
                                  ? "glass border border-primary/30 text-primary hover:bg-primary/10"
                                  : "hover:glass text-muted-foreground hover:text-foreground"
                            }
                          `}
                        >
                          {day}
                          {hasEvent && !isSelected && <div className="w-1 h-1 bg-primary rounded-full mx-auto mt-1" />}
                        </button>
                      )
                    })}
                  </div>
                </>
              )}

              {calendarView === "day" && (
                <div className="space-y-4">
                  <div className="text-center text-lg font-semibold text-foreground">
                    {selectedDate ? `January ${selectedDate}, 2024` : "Select a date"}
                  </div>
                  {selectedDate && eventDates.includes(selectedDate) && (
                    <div className="space-y-3">
                      {events
                        .filter((event) => event.date.includes(selectedDate.toString()))
                        .map((event) => (
                          <div key={event.id} className="glass p-4 rounded-lg border border-primary/20">
                            <div className="flex items-center gap-3 mb-2">
                              <div
                                className={`w-3 h-3 rounded-full ${
                                  event.type === "Training" ? "bg-blue-500" : "bg-red-500"
                                }`}
                              />
                              <span className="font-semibold text-foreground">{event.title}</span>
                              <span className="text-muted-foreground">• {event.time}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{event.description}</p>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}

              {calendarView === "week" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-7 gap-2">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, index) => (
                      <div key={day} className="text-center">
                        <div className="text-sm font-medium text-muted-foreground mb-2">{day}</div>
                        <div className="space-y-1">
                          {[15, 16, 17, 18, 19, 20, 21].map((date, dateIndex) => {
                            const hasEvent = eventDates.includes(date)
                            return (
                              <button
                                key={date}
                                onClick={() => setSelectedDate(date)}
                                className={`
                                  w-full p-2 rounded text-sm transition-all
                                  ${hasEvent ? "glass border border-primary/30 text-primary" : "text-muted-foreground hover:glass"}
                                `}
                              >
                                {date}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Event details for selected date */}
              {selectedDate && eventDates.includes(selectedDate) && calendarView === "month" && (
                <div className="mt-6 glass-card p-4 rounded-lg border border-primary/20">
                  <h4 className="font-semibold text-foreground mb-2">Events on January {selectedDate}</h4>
                  <div className="space-y-2">
                    {events
                      .filter((event) => event.date.includes(selectedDate.toString()))
                      .map((event) => (
                        <div key={event.id} className="flex items-center gap-3 text-sm">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              event.type === "Training" ? "bg-blue-500" : "bg-red-500"
                            }`}
                          />
                          <span className="text-foreground">{event.title}</span>
                          <span className="text-muted-foreground">• {event.time}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={viewAttendanceEventId !== null} onOpenChange={() => setViewAttendanceEventId(null)}>
        <DialogContent className="glass-modal border-border/50 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground text-balance">Attendance Details</DialogTitle>
          </DialogHeader>

          {viewAttendanceEventId && (
            <div className="space-y-4 mt-4">
              {(() => {
                const event = events.find((e) => e.id === viewAttendanceEventId)
                if (!event) return null

                const percentage = getAttendancePercentage(event)
                const presentPlayers =
                  Array.isArray(event.attendance.present) &&
                  event.attendance.present.length > 0 &&
                  typeof event.attendance.present[0] === "object"
                    ? (event.attendance.present as Array<{ playerId: string; timestamp: string }>)
                    : []

                return (
                  <>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-1">{percentage}%</div>
                      <div className="text-sm text-muted-foreground">Attendance Rate</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass p-3 rounded-lg">
                        <div className="text-lg font-semibold text-green-400">
                          {presentPlayers.length || (event.attendance.present as unknown as string[]).length}
                        </div>
                        <div className="text-sm text-muted-foreground">Present</div>
                        <div className="mt-2 space-y-2 max-h-32 overflow-y-auto font-sans">
                          {presentPlayers.length > 0
                            ? presentPlayers.map((player) => (
                                <div key={player.playerId} className="text-xs">
                                  <div className="text-foreground font-medium">{player.playerId}</div>
                                  <div className="text-muted-foreground flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {formatTimestamp(player.timestamp)}
                                  </div>
                                </div>
                              ))
                            : (event.attendance.present as unknown as string[]).map((playerId) => (
                                <div key={playerId} className="text-xs text-foreground">
                                  {playerId}
                                </div>
                              ))}
                        </div>
                      </div>

                      <div className="glass p-3 rounded-lg">
                        <div className="text-lg font-semibold text-red-400">{event.attendance.absent.length}</div>
                        <div className="text-sm text-muted-foreground">Absent</div>
                        <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                          {event.attendance.absent.map((playerId) => (
                            <div key={playerId} className="text-xs text-foreground">
                              {playerId}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )
              })()}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Floating Create Button */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogTrigger asChild>
          <Button
            size="lg"
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 border border-primary/20"
          >
            <Plus className="h-6 w-6" />
          </Button>
        </DialogTrigger>

        <DialogContent className="glass-modal border-border/50 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground text-balance">Create New Event</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="event-name" className="text-foreground">
                Event Name
              </Label>
              <Input
                id="event-name"
                placeholder="Enter event name"
                className="glass border-border/50 bg-input text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-type" className="text-foreground">
                Event Type
              </Label>
              <Select>
                <SelectTrigger className="glass border-border/50 bg-input text-foreground">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent className="glass-modal border-border/50">
                  <SelectItem value="training">Training Session</SelectItem>
                  <SelectItem value="match">Match</SelectItem>
                  <SelectItem value="meeting">Team Meeting</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-date" className="text-foreground">
                  Date
                </Label>
                <Input id="event-date" type="date" className="glass border-border/50 bg-input text-foreground" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="event-time" className="text-foreground">
                  Time
                </Label>
                <Input id="event-time" type="time" className="glass border-border/50 bg-input text-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-location" className="text-foreground">
                Location
              </Label>
              <Input
                id="event-location"
                placeholder="Enter location"
                className="glass border-border/50 bg-input text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsCreateModalOpen(false)}
                className="flex-1 glass border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setIsCreateModalOpen(false)}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Create Event
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
