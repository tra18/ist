import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Layout from '../../components/Layout'
import {
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  User,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Bell
} from 'lucide-react'

function StudentCalendar() {
  const { user } = useAuth()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [view, setView] = useState('month') // month, week, day
  const [events, setEvents] = useState([])
  const [filter, setFilter] = useState('all') // all, classes, exams, assignments

  // Données d'exemple pour le calendrier
  const mockEvents = [
    {
      id: 1,
      title: 'Algorithmes Avancés',
      type: 'class',
      date: new Date(2024, 11, 15, 8, 0), // 15 décembre 2024, 8h00
      endTime: new Date(2024, 11, 15, 10, 0),
      location: 'Salle A101',
      professor: 'Dr. Diallo',
      description: 'Cours sur les algorithmes de tri avancés'
    },
    {
      id: 2,
      title: 'Examen Base de Données',
      type: 'exam',
      date: new Date(2024, 11, 18, 9, 0),
      endTime: new Date(2024, 11, 18, 12, 0),
      location: 'Amphithéâtre B',
      professor: 'Dr. Bah',
      description: 'Examen final de Base de Données'
    },
    {
      id: 3,
      title: 'Projet Réseaux',
      type: 'assignment',
      date: new Date(2024, 11, 20, 23, 59),
      endTime: new Date(2024, 11, 20, 23, 59),
      location: 'En ligne',
      professor: 'Dr. Camara',
      description: 'Rendu du projet de réseaux'
    },
    {
      id: 4,
      title: 'Sécurité Informatique',
      type: 'class',
      date: new Date(2024, 11, 16, 14, 0),
      endTime: new Date(2024, 11, 16, 16, 0),
      location: 'Salle C203',
      professor: 'Dr. Traoré',
      description: 'Introduction à la cryptographie'
    },
    {
      id: 5,
      title: 'TP Programmation',
      type: 'class',
      date: new Date(2024, 11, 17, 10, 0),
      endTime: new Date(2024, 11, 17, 12, 0),
      location: 'Labo Informatique',
      professor: 'Dr. Diallo',
      description: 'Travaux pratiques en Java'
    }
  ]

  useEffect(() => {
    // Filtrer les événements selon le filtre sélectionné
    let filteredEvents = mockEvents
    if (filter !== 'all') {
      filteredEvents = mockEvents.filter(event => event.type === filter)
    }
    setEvents(filteredEvents)
  }, [filter])

  const getEventTypeInfo = (type) => {
    switch (type) {
      case 'class':
        return { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: BookOpen, label: 'Cours' }
      case 'exam':
        return { color: 'bg-red-100 text-red-800 border-red-200', icon: Calendar, label: 'Examen' }
      case 'assignment':
        return { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock, label: 'Devoir' }
      default:
        return { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: Calendar, label: 'Événement' }
    }
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getEventsForDate = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate.toDateString() === date.toDateString()
    })
  }

  const getEventsForWeek = (startDate) => {
    const endDate = new Date(startDate)
    endDate.setDate(startDate.getDate() + 6)
    
    return events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate >= startDate && eventDate <= endDate
    })
  }

  const renderMonthView = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
    
    const days = []
    const currentDay = new Date(startDate)
    
    for (let i = 0; i < 42; i++) {
      const dayEvents = getEventsForDate(currentDay)
      const isCurrentMonth = currentDay.getMonth() === month
      const isToday = currentDay.toDateString() === new Date().toDateString()
      const isSelected = currentDay.toDateString() === selectedDate.toDateString()
      
      days.push(
        <div
          key={i}
          className={`min-h-[120px] p-2 border border-gray-200 ${
            isCurrentMonth ? 'bg-white' : 'bg-gray-50'
          } ${isToday ? 'bg-blue-50' : ''} ${isSelected ? 'ring-2 ring-primary-500' : ''}`}
          onClick={() => setSelectedDate(new Date(currentDay))}
        >
          <div className={`text-sm font-medium mb-1 ${
            isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
          } ${isToday ? 'text-primary-600' : ''}`}>
            {currentDay.getDate()}
          </div>
          <div className="space-y-1">
            {dayEvents.slice(0, 3).map(event => {
              const typeInfo = getEventTypeInfo(event.type)
              return (
                <div
                  key={event.id}
                  className={`text-xs p-1 rounded border ${typeInfo.color} truncate`}
                  title={event.title}
                >
                  {formatTime(new Date(event.date))} {event.title}
                </div>
              )
            })}
            {dayEvents.length > 3 && (
              <div className="text-xs text-gray-500">
                +{dayEvents.length - 3} autres
              </div>
            )}
          </div>
        </div>
      )
      
      currentDay.setDate(currentDay.getDate() + 1)
    }
    
    return days
  }

  const renderWeekView = () => {
    const startOfWeek = new Date(selectedDate)
    startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay())
    
    const weekEvents = getEventsForWeek(startOfWeek)
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
    
    return (
      <div className="grid grid-cols-7 gap-4">
        {days.map((day, index) => {
          const dayDate = new Date(startOfWeek)
          dayDate.setDate(startOfWeek.getDate() + index)
          const dayEvents = getEventsForDate(dayDate)
          
          return (
            <div key={index} className="min-h-[400px] border border-gray-200 rounded-lg p-3">
              <div className="text-center mb-3">
                <div className="text-sm font-medium text-gray-600">{day}</div>
                <div className={`text-lg font-bold ${
                  dayDate.toDateString() === new Date().toDateString() ? 'text-primary-600' : 'text-gray-900'
                }`}>
                  {dayDate.getDate()}
                </div>
              </div>
              <div className="space-y-2">
                {dayEvents.map(event => {
                  const typeInfo = getEventTypeInfo(event.type)
                  return (
                    <div
                      key={event.id}
                      className={`p-2 rounded border ${typeInfo.color} text-xs`}
                    >
                      <div className="font-medium">{event.title}</div>
                      <div className="text-gray-600">
                        {formatTime(new Date(event.date))} - {formatTime(new Date(event.endTime))}
                      </div>
                      <div className="text-gray-600">{event.location}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  const renderDayView = () => {
    const dayEvents = getEventsForDate(selectedDate)
    
    return (
      <div className="space-y-4">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {formatDate(selectedDate)}
          </h2>
        </div>
        
        {dayEvents.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Aucun événement prévu pour cette journée</p>
          </div>
        ) : (
          <div className="space-y-4">
            {dayEvents.map(event => {
              const typeInfo = getEventTypeInfo(event.type)
              return (
                <div key={event.id} className="bg-white rounded-lg shadow p-6 border-l-4 border-primary-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <typeInfo.icon className="h-5 w-5 text-primary-600 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                        <span className={`ml-3 px-2 py-1 text-xs font-medium rounded-full ${typeInfo.color}`}>
                          {typeInfo.label}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{event.description}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 text-gray-400 mr-2" />
                          <span>
                            {formatTime(new Date(event.date))} - {formatTime(new Date(event.endTime))}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center">
                          <User className="h-4 w-4 text-gray-400 mr-2" />
                          <span>{event.professor}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  const navigateWeek = (direction) => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + (direction * 7))
    setSelectedDate(newDate)
  }

  const navigateDay = (direction) => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + direction)
    setSelectedDate(newDate)
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Calendrier Scolaire</h1>
            <p className="text-gray-600">Consultez votre emploi du temps et vos événements</p>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Tous les événements</option>
              <option value="class">Cours</option>
              <option value="exam">Examens</option>
              <option value="assignment">Devoirs</option>
            </select>
          </div>
        </div>

        {/* View Controls */}
        <div className="flex justify-between items-center bg-white rounded-lg shadow p-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setView('month')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                view === 'month' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Mois
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                view === 'week' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Semaine
            </button>
            <button
              onClick={() => setView('day')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                view === 'day' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Jour
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {view === 'month' && (
              <>
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-lg font-semibold">
                  {currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                </span>
                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {view === 'week' && (
              <>
                <button
                  onClick={() => navigateWeek(-1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-lg font-semibold">
                  Semaine du {selectedDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                </span>
                <button
                  onClick={() => navigateWeek(1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {view === 'day' && (
              <>
                <button
                  onClick={() => navigateDay(-1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-lg font-semibold">
                  {selectedDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                <button
                  onClick={() => navigateDay(1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Calendar Content */}
        <div className="bg-white rounded-lg shadow">
          {view === 'month' && (
            <div>
              {/* Month Header */}
              <div className="grid grid-cols-7 gap-0 border-b">
                {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(day => (
                  <div key={day} className="p-3 text-center font-medium text-gray-700 bg-gray-50">
                    {day}
                  </div>
                ))}
              </div>
              {/* Month Grid */}
              <div className="grid grid-cols-7 gap-0">
                {renderMonthView()}
              </div>
            </div>
          )}

          {view === 'week' && (
            <div className="p-6">
              {renderWeekView()}
            </div>
          )}

          {view === 'day' && (
            <div className="p-6">
              {renderDayView()}
            </div>
          )}
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Prochains Événements</h3>
          <div className="space-y-3">
            {events
              .filter(event => new Date(event.date) > new Date())
              .sort((a, b) => new Date(a.date) - new Date(b.date))
              .slice(0, 5)
              .map(event => {
                const typeInfo = getEventTypeInfo(event.type)
                return (
                  <div key={event.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <typeInfo.icon className="h-5 w-5 text-primary-600 mr-3" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{event.title}</div>
                      <div className="text-sm text-gray-600">
                        {formatDate(new Date(event.date))} à {formatTime(new Date(event.date))}
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${typeInfo.color}`}>
                      {typeInfo.label}
                    </span>
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default StudentCalendar

