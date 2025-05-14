// content/eventContent.js
export const eventContent = {
  metadata: {
    title: "Events",
    description: "Stay updated with all the events and activities happening at Vruksh Special School.",
  },
  header: {
    heading: "Events",
    subheading: "Stay updated with all the events and activities happening at Vruksh Special School.",
  },
  upcomingEvents: [
    {
      id: 1,
      title: "Annual Sports Day",
      date: new Date(2025, 4, 15), // May 15, 2025
      time: "9:00 AM - 3:00 PM",
      location: "School Grounds",
      description:
        "A day of fun sports activities and competitions for all students. Parents are welcome to attend and cheer for their children.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Sports",
    },
    {
      id: 2,
      title: "Art Exhibition",
      date: new Date(2025, 5, 10), // June 10, 2025
      time: "11:00 AM - 4:00 PM",
      location: "School Auditorium",
      description:
        "Showcasing the artistic talents of our students. Artwork will be available for purchase, with proceeds supporting our art program.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Arts",
    },
    {
      id: 3,
      title: "Parent-Teacher Conference",
      date: new Date(2025, 6, 5), // July 5, 2025
      time: "9:00 AM - 5:00 PM",
      location: "Classrooms",
      description:
        "Individual meetings with teachers to discuss student progress and development plans.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Academic",
    },
    {
      id: 4,
      title: "Summer Camp Registration",
      date: new Date(2025, 3, 20), // April 20, 2025
      time: "10:00 AM - 2:00 PM",
      location: "School Office",
      description:
        "Register your child for our summer camp program featuring various activities and learning opportunities.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Camp",
    },
  ],
  pastEvents: [
    {
      id: 5,
      title: "Annual Day Celebration",
      date: new Date(2024, 11, 15), // December 15, 2024
      location: "School Auditorium",
      description:
        "A grand celebration showcasing student performances, achievements, and cultural programs.",
      image: "/placeholder.svg?height=400&width=600",
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "Cultural",
    },
    {
      id: 6,
      title: "Science Exhibition",
      date: new Date(2024, 9, 25), // October 25, 2024
      location: "School Hall",
      description:
        "Students showcased their scientific knowledge through innovative projects and experiments.",
      image: "/placeholder.svg?height=400&width=600",
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "Academic",
    },
    {
      id: 7,
      title: "Independence Day Celebration",
      date: new Date(2024, 7, 15), // August 15, 2024
      location: "School Grounds",
      description:
        "A patriotic celebration with flag hoisting, cultural performances, and special activities.",
      image: "/placeholder.svg?height=400&width=600",
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "Cultural",
    },
    {
      id: 8,
      title: "Parents Workshop",
      date: new Date(2024, 6, 5), // July 5, 2024
      location: "Conference Room",
      description:
        "An interactive workshop for parents on supporting children with special needs at home.",
      image: "/placeholder.svg?height=400&width=600",
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      category: "Workshop",
    },
  ],
  venueInfo: {
    title: "Host Your Event at Our School",
    description: "Our facilities are available for community events, workshops, and seminars related to special education.",
    features: [
      "Modern auditorium with seating for 200 people",
      "Conference rooms for smaller gatherings",
      "Outdoor spaces for recreational events",
      "Fully accessible facilities",
    ],
    buttonText: "Inquire About Venue",
    image: "/placeholder.svg?height=400&width=600",
    imageAlt: "School facilities",
  },
  tabs: {
    all: "All",
    Cultural: "Cultural",
    Academic: "Academic",
    Sports: "Sports",
  },
  sectionTitles: {
    upcomingEvents: "Upcoming Events",
    eventCalendar: "Event Calendar",
    pastEvents: "Past Events",
    eventsOnDate: "Events on {date}",
    noEvents: "No events scheduled",
    aboutEvent: "About the Event",
    eventGallery: "Event Gallery",
    eventVideo: "Event Video",
  },
  common: {
    viewDetails: "View Details",
    attendees: "120+ Attendees",
    close: "Close",
  },
};