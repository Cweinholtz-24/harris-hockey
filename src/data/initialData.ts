import { ProgramItem, ScheduleSlot, VideoItem, TestimonialItem, SiteAnnouncement, SiteSettings } from '../types';

export const INITIAL_PROGRAMS: ProgramItem[] = [
  {
    id: 'private-training',
    title: 'Private Training',
    subtitle: '1-on-1 Elite Skill & Tactical Coaching',
    tagline: 'PRO PERFORMANCE PUTS THE PIECES TOGETHER',
    description: 'Elevate your skills, hockey IQ, and edgework with customized 1-on-1 private training sessions tailored precisely to your game needs.',
    pricing: '$125 instruction fee',
    pricingDetails: 'Plus the cost of ice time at designated rink',
    availability: 'Available year-round',
    location: 'All Buffalo & Niagara area rinks',
    features: [
      'Comprehensive custom skill assessment & progression',
      'High-repetition power skating & edge mechanics',
      'Game-situation shooting, deceptive releases & puck protection',
      'Real-time coach feedback on body positioning and balance',
      'Personalized progression plan for youth, AAA & junior players'
    ],
    badge: 'Most Popular',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Placeholder ready to swap
    posterUrl: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80',
    active: true,
    order: 1
  },
  {
    id: 'small-group-training',
    title: 'Small Group Training',
    subtitle: 'High-Tempo Tactical & Skill Development',
    tagline: 'NO EXCUSES, JUST GET BETTER',
    description: 'Intense, high-repetition skills and small-area tactical training for 2 to 10 players. Fast-paced drills designed to push compete levels and hockey IQ.',
    pricing: '$125 instruction fee',
    pricingDetails: 'Plus cost of ice (shared among participants or private group)',
    availability: 'Available year-round',
    location: 'All Buffalo & Niagara area rinks',
    features: [
      'Maximum 10 players for high coach-to-player ratio',
      'Small area games, passing under pressure & puck battles',
      'Puck support, transition skating & timing mechanics',
      'Competitive battle drills and hockey decision making',
      'Customized group matchups by age and skill tier'
    ],
    badge: 'High Tempo',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?auto=format&fit=crop&w=800&q=80',
    active: true,
    order: 2
  },
  {
    id: 'spring-summer-clinics',
    title: 'Spring & Summer Clinics',
    subtitle: 'Multi-Week High-Impact Skill Series & Holiday Camps',
    tagline: 'WHEN THE SEASON ENDS - THE TRAINING BEGINS',
    description: 'Structured clinic series designed to accelerate speed, edgework, puckhandling, passing, physical play, and scoring during the off-season and holiday breaks.',
    pricing: '$30 single / $50 double',
    pricingDetails: '$30 for single session | $50 for back-to-backs / doubles',
    availability: 'April to August off-season & in-season holiday breaks',
    location: 'Primarily at Hyde Park Ice Pavilion',
    features: [
      'Focused skill progressions: stride power, edgework & agility',
      'Deceptive stickhandling, toe drags & shooting in stride',
      'Checking, angling, spatial awareness & physical confidence',
      'Single session and discounted double-session registration',
      'Capped participant numbers for maximum individual reps'
    ],
    badge: 'Registration Open',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    active: true,
    order: 3
  },
  {
    id: 'video-analysis',
    title: 'Individual Video Analysis',
    subtitle: 'Visual Breakdown, Shift Tracking & Tactical Review',
    tagline: 'VISUAL FEEDBACK IS A CRITICAL ELEMENT IN TODAY’S GAME',
    description: 'Bridge the missing link with detailed game breakdowns, shift evaluations, and tactical coaching to see the game from a whole new angle.',
    pricing: 'Custom Tiered Pricing',
    pricingDetails: 'Shift-edited review (discounted) or full unedited game breakdown',
    availability: 'Available year-round (Remote / Virtual)',
    location: 'Online video conference / recorded video package',
    features: [
      'Shift-by-shift clip tagging & tactical analysis',
      'Zoom-in on-screen telestration, route lines & spatial diagrams',
      'Body posture, scanning habits & puck recovery evaluation',
      'Identify recurring blind spots and high-percentage scoring opportunities',
      'Comprehensive PDF evaluation report & 1-on-1 virtual coach review'
    ],
    badge: 'Strategic Advantage',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    active: true,
    order: 4
  },
  {
    id: 'off-ice-training',
    title: 'Off-Ice Skills Training',
    subtitle: 'Shooting, Puck Handling & Dryland Conditioning',
    tagline: 'BUILD ATHLETICISM TO DOMINATE ON-ICE',
    description: 'Targeted off-ice hockey workouts developing shooting mechanics, hand speed, puck control, agility, balance, and core strength.',
    pricing: '$60 instruction fee',
    pricingDetails: 'Plus potential cost of facility rental (if at Pelittera’s)',
    availability: 'Available year-round',
    location: 'At your home setup or Pelittera’s Fitness',
    features: [
      'Shooting velocity, quick release & backhand shooting biomechanics',
      'Fast-twitch hand-eye coordination & obstacle puckhandling',
      'Agility ladder, plyometrics & hockey-specific movement patterns',
      'Private 1-on-1 or small group off-ice sessions',
      'Custom home drill routine provided for independent practice'
    ],
    badge: 'Dryland Mastery',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    active: true,
    order: 5
  },
  {
    id: 'team-training',
    title: 'Team Training',
    subtitle: 'Custom System Implementation & Skill Progression',
    tagline: 'ADVANCED TEAM DEVELOPMENT & PLAY EXECUTION',
    description: 'Topic-specific team practices running high-tempo systems and position-specific skills for minor hockey, high school, and travel teams.',
    pricing: '$125 / hour',
    pricingDetails: 'Instruction fee for full team practice sessions',
    availability: 'Available year-round at all rinks',
    location: 'Your team’s home rink or scheduled area arena',
    features: [
      'Breakouts, regroups & transition execution',
      'Powerplay & penalty kill setup, entries & puck recovery',
      'Offensive zone cycle, net-front screening & tip mastery',
      'Defensive zone coverage, gap control & stick checking',
      'Custom consultation with head coaching staff on team goals'
    ],
    badge: 'Team Packages',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80',
    active: true,
    order: 6
  }
];

export const INITIAL_SLOTS: ScheduleSlot[] = [
  {
    id: 'slot-clinic-1',
    programId: 'spring-summer-clinics',
    programTitle: 'Spring Clinic: Power Skating & Edgework',
    date: '2026-04-18',
    startTime: '09:00 AM',
    endTime: '10:15 AM',
    location: 'Hyde Park Ice Pavilion - Rink 1',
    instructor: 'Coach Harris',
    maxCapacity: 16,
    singlePrice: 30,
    doublePrice: 50,
    sessionType: 'single',
    ageGroup: 'Squirt & Peewee (Ages 9-12)',
    notes: 'Focus on deep edge control, forward/backward transition speed, and lateral explosiveness.',
    registrations: [
      {
        id: 'reg-1',
        slotId: 'slot-clinic-1',
        programTitle: 'Spring Clinic: Power Skating & Edgework',
        date: '2026-04-18',
        time: '09:00 AM',
        location: 'Hyde Park Ice Pavilion - Rink 1',
        playerName: 'Liam Miller',
        playerAge: 11,
        playerLevel: 'Peewee AA',
        parentName: 'Dave Miller',
        parentEmail: 'dave.miller@example.com',
        parentPhone: '(716) 555-0142',
        sessionChoice: 'single',
        pricePaid: 30,
        notes: 'Needs work on outside edges',
        createdAt: '2026-04-01T10:00:00Z',
        status: 'Confirmed'
      },
      {
        id: 'reg-2',
        slotId: 'slot-clinic-1',
        programTitle: 'Spring Clinic: Power Skating & Edgework',
        date: '2026-04-18',
        time: '09:00 AM',
        location: 'Hyde Park Ice Pavilion - Rink 1',
        playerName: 'Ethan Brooks',
        playerAge: 10,
        playerLevel: 'Squirt Major',
        parentName: 'Sarah Brooks',
        parentEmail: 'sbrooks@example.com',
        parentPhone: '(716) 555-0188',
        sessionChoice: 'double',
        pricePaid: 50,
        notes: 'Doing both back-to-back sessions',
        createdAt: '2026-04-02T14:30:00Z',
        status: 'Confirmed'
      }
    ]
  },
  {
    id: 'slot-clinic-2',
    programId: 'spring-summer-clinics',
    programTitle: 'Spring Clinic: Stickhandling & Deceptive Shooting',
    date: '2026-04-18',
    startTime: '10:30 AM',
    endTime: '11:45 AM',
    location: 'Hyde Park Ice Pavilion - Rink 1',
    instructor: 'Coach Harris',
    maxCapacity: 16,
    singlePrice: 30,
    doublePrice: 50,
    sessionType: 'double',
    ageGroup: 'Squirt & Peewee (Ages 9-12)',
    notes: 'Back-to-back with Session 1. Toe drags, shooting in stride, screen tips.',
    registrations: [
      {
        id: 'reg-3',
        slotId: 'slot-clinic-2',
        programTitle: 'Spring Clinic: Stickhandling & Deceptive Shooting',
        date: '2026-04-18',
        time: '10:30 AM',
        location: 'Hyde Park Ice Pavilion - Rink 1',
        playerName: 'Ethan Brooks',
        playerAge: 10,
        playerLevel: 'Squirt Major',
        parentName: 'Sarah Brooks',
        parentEmail: 'sbrooks@example.com',
        parentPhone: '(716) 555-0188',
        sessionChoice: 'double',
        pricePaid: 50,
        createdAt: '2026-04-02T14:30:00Z',
        status: 'Confirmed'
      }
    ]
  },
  {
    id: 'slot-private-1',
    programId: 'private-training',
    programTitle: 'Private 1-on-1 Elite Training',
    date: '2026-04-21',
    startTime: '04:00 PM',
    endTime: '05:00 PM',
    location: 'Hyde Park Ice Pavilion - Rink 2',
    instructor: 'Coach Harris',
    maxCapacity: 1,
    singlePrice: 125,
    sessionType: 'private',
    ageGroup: 'All Ages / Competitive',
    notes: '1-on-1 dedicated ice instruction + custom drill protocol.',
    registrations: []
  },
  {
    id: 'slot-private-2',
    programId: 'private-training',
    programTitle: 'Private 1-on-1 Elite Training',
    date: '2026-04-21',
    startTime: '05:15 PM',
    endTime: '06:15 PM',
    location: 'Hyde Park Ice Pavilion - Rink 2',
    instructor: 'Coach Harris',
    maxCapacity: 1,
    singlePrice: 125,
    sessionType: 'private',
    ageGroup: 'All Ages / Competitive',
    notes: '1-on-1 dedicated ice instruction.',
    registrations: [
      {
        id: 'reg-4',
        slotId: 'slot-private-2',
        programTitle: 'Private 1-on-1 Elite Training',
        date: '2026-04-21',
        time: '05:15 PM',
        location: 'Hyde Park Ice Pavilion - Rink 2',
        playerName: 'Mason Campbell',
        playerAge: 14,
        playerLevel: 'Bantam AAA',
        parentName: 'Robert Campbell',
        parentEmail: 'rcampbell@example.com',
        parentPhone: '(716) 555-0199',
        sessionChoice: 'standard',
        pricePaid: 125,
        notes: 'Focus on defensive gap control & breakout passes',
        createdAt: '2026-04-05T09:15:00Z',
        status: 'Confirmed'
      }
    ]
  },
  {
    id: 'slot-off-ice-1',
    programId: 'off-ice-training',
    programTitle: 'Off-Ice Shooting & Hand Speed Clinic',
    date: '2026-04-23',
    startTime: '05:30 PM',
    endTime: '06:30 PM',
    location: 'Pelittera’s Fitness Facility',
    instructor: 'Coach Harris',
    maxCapacity: 8,
    singlePrice: 60,
    sessionType: 'single',
    ageGroup: 'Bantam & Midget (Ages 13-17)',
    notes: 'Shooting velocity, rapid stickhandling speed & core stability.',
    registrations: []
  }
];

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'vid-hero',
    title: 'Harris Hockey — Year-Round Elite Development',
    category: 'All',
    description: 'High-speed edge control, deceptive stickhandling, and game-situation drills in action.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=1200&q=80',
    duration: '1:45',
    featured: true
  },
  {
    id: 'vid-skating',
    title: 'Vector Force Skating & Stride Extension',
    category: 'Skating',
    description: 'Deep outside edge transitions, hip mobility, and acceleration from a standstill.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?auto=format&fit=crop&w=800&q=80',
    duration: '0:45'
  },
  {
    id: 'vid-stickhandling',
    title: 'Deceptive Puck Protection & Small-Area Moves',
    category: 'Stickhandling',
    description: 'Handling pucks through narrow channels, body shielding, and forehand-to-backhand transfers.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    duration: '0:50'
  },
  {
    id: 'vid-shooting',
    title: 'Catch & Release Quick Snaps',
    category: 'Shooting',
    description: 'Changing shooting angles, one-touch releases, and elevated backhand mechanics.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    duration: '0:40'
  },
  {
    id: 'vid-tactics',
    title: 'Offensive Zone Cycling & Net Drive Systems',
    category: 'Tactics',
    description: 'High-low cycling, drawing defenders out of position, and activating the weak-side defenseman.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80',
    duration: '1:15'
  },
  {
    id: 'vid-analysis',
    title: 'Game Tape Shift-by-Shift Tactical Review',
    category: 'Video Analysis',
    description: 'Sample shift breakdown highlighting route efficiency, gap management, and scanning cues.',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    posterUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    duration: '2:10'
  }
];

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote: 'I just wanted to thank Coach Harris for the transformation in my son over the past year. We have attended high-end clinics across the region and in Ontario, but the individual attention, discipline, and skill progression here produced far more development than all others combined.',
    author: 'Brendan’s Dad',
    role: 'Parent / Family',
    playerDetails: 'Peewee AA Player',
    rating: 5,
    highlight: 'Far more development than all other clinics combined'
  },
  {
    id: 'test-2',
    quote: 'The Spring Clinics and 1-on-1 private sessions helped my son immensely. The intense drill design, character building, and rapid feedback doubled his goal tally this past season. You can see the confidence every time he touches the puck.',
    author: 'Patrick’s Mom',
    role: 'Parent / Family',
    playerDetails: 'Squirt Major Player',
    rating: 5,
    highlight: 'Doubled his scoring and game confidence'
  },
  {
    id: 'test-3',
    quote: 'Coach Harris broke down my skating stride and shot release during private sessions and off-ice workouts. Learning how to disguise my release and use my outside edges under pressure allowed me to make our varsity roster as a freshman.',
    author: 'Ryan K.',
    role: 'Player',
    playerDetails: 'High School Varsity Defenseman',
    rating: 5,
    highlight: 'Made varsity as a freshman with refined mechanics'
  },
  {
    id: 'test-4',
    quote: 'We brought Harris Hockey in to run our travel team’s breakout and powerplay skill sessions. The drills were structured with high purpose, the tempo was relentless, and the players took the concepts straight into our championship tournament.',
    author: 'Coach Dave M.',
    role: 'Coach',
    playerDetails: 'Bantam AAA Head Coach',
    rating: 5,
    highlight: 'Relentless tempo and game-transferable tactics'
  },
  {
    id: 'test-5',
    quote: 'The video analysis was an absolute eye-opener for our family. Watching the shift breakdowns with telestrated positioning showed my son exactly what he was doing without realizing it. His hockey IQ leaped overnight.',
    author: 'Kevin’s Dad',
    role: 'Parent / Family',
    playerDetails: 'Bantam Major Player',
    rating: 5,
    highlight: 'Hockey IQ leaped overnight with video breakdown'
  }
];

export const INITIAL_ANNOUNCEMENT: SiteAnnouncement = {
  text: '2026 Spring & Summer Clinic Registration Now Open! Limited Spots Available.',
  linkText: 'View Schedule & Register',
  linkTarget: '#schedule',
  isActive: true,
  badge: 'Registration Live'
};

export const INITIAL_SETTINGS: SiteSettings = {
  siteTitle: 'Harris Hockey',
  tagline: 'Elite Hockey Skills, Power Skating & Tactical Development in Buffalo & Niagara',
  phone: '(716) 912-4465',
  email: 'info@harrishockey.com',
  instagramUrl: 'https://www.instagram.com',
  facebookUrl: 'https://www.facebook.com',
  youtubeUrl: 'https://www.youtube.com',
  heroVideoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  heroVideoPoster: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=1600&q=85',
  adminPasscode: 'hockey2026'
};
