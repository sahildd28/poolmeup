import { User, Host, RideHistory, Community, PoolRequest, CommunityFeedItem } from '@/types/models';

export const currentUser: User = {
  id: 'u1',
  name: 'Aditya Sharma',
  initials: 'AS',
  email: 'aditya.sharma@tcs.com',
  company: 'TCS',
  designation: 'Software Engineer',
  zone: 'Powai IT Park',
  rating: 4.9,
  totalRides: 128,
  role: 'consumer',
  gender: 'male',
  vehicleType: 'car_4',
  vehicleModel: 'Honda City',
  isVerified: true,
  emergencyContacts: [
    { id: 'ec1', name: 'Priya Sharma', phone: '+91 98765 43210', relation: 'Sister' },
    { id: 'ec2', name: 'Ramesh Sharma', phone: '+91 98765 00000', relation: 'Father' },
  ],
  createdAt: '2024-01-15T09:00:00Z',
};

export const recentPoolers: Pick<User, 'id' | 'name' | 'initials' | 'gender'>[] = [
  { id: 'p1', name: 'Anish K.', initials: 'AK', gender: 'male' },
  { id: 'p2', name: 'Rohan M.', initials: 'RM', gender: 'male' },
  { id: 'p3', name: 'Priya S.', initials: 'PS', gender: 'female' },
  { id: 'p4', name: 'Vikram N.', initials: 'VN', gender: 'male' },
  { id: 'p5', name: 'Sneha T.', initials: 'ST', gender: 'female' },
];

export const activeHosts: Host[] = [
  {
    id: 'h1',
    user: {
      id: 'u2', name: 'Anish K.', initials: 'AK',
      email: 'anish.k@tcs.com', company: 'TCS',
      designation: 'Senior Developer', zone: 'Powai IT Park',
      rating: 4.8, totalRides: 64, role: 'host',
      gender: 'male', vehicleType: 'car_4', vehicleModel: 'Honda City',
      isVerified: true, createdAt: '2023-06-01T00:00:00Z',
    },
    vehicleType: 'car_4',
    vehicleModel: 'Honda City',
    totalSeats: 4,
    availableSeats: 2,
    occupants: [
      { userId: 'u5', gender: 'male', name: 'Suresh P.', initials: 'SP' },
      { userId: 'u6', gender: 'female', name: 'Meera K.', initials: 'MK' },
    ],
    departureTime: '6:10 PM',
    departureTimestamp: Date.now() + 600000,
    dropZone: 'Main Road near Powai Lake',
    rating: 4.8,
    status: 'active',
    isNearRoute: true,
    notifyOnRequest: true,
    autoAcceptPastRiders: false,
    zoneMatchType: 'same_company',
  },
  {
    id: 'h2',
    user: {
      id: 'u3', name: 'Priya S.', initials: 'PS',
      email: 'priya.s@deloitte.com', company: 'Deloitte',
      designation: 'Analyst', zone: 'Powai IT Park',
      rating: 5.0, totalRides: 89, role: 'host',
      gender: 'female', vehicleType: 'bike', vehicleModel: 'Vespa',
      isVerified: true, createdAt: '2023-08-10T00:00:00Z',
    },
    vehicleType: 'bike',
    vehicleModel: 'Vespa',
    totalSeats: 1,
    availableSeats: 1,
    occupants: [],
    departureTime: '6:30 PM',
    departureTimestamp: Date.now() + 1800000,
    dropZone: 'Deloitte HQ Tower B',
    rating: 5.0,
    status: 'active',
    isWomenOnly: true,
    distanceAway: '4 mins away',
    notifyOnRequest: true,
    autoAcceptPastRiders: true,
    zoneMatchType: 'same_zone',
  },
  {
    id: 'h3',
    user: {
      id: 'u4', name: 'Rohan S.', initials: 'RS',
      email: 'rohan.s@wipro.com', company: 'Wipro',
      designation: 'Lead Engineer', zone: 'Powai IT Park',
      rating: 4.7, totalRides: 45, role: 'host',
      gender: 'male', vehicleType: 'car_4', vehicleModel: 'Maruti Swift',
      isVerified: true, createdAt: '2023-09-20T00:00:00Z',
    },
    vehicleType: 'car_4',
    vehicleModel: 'Maruti Swift',
    totalSeats: 4,
    availableSeats: 3,
    occupants: [{ userId: 'u7', gender: 'male', name: 'Nikhil T.', initials: 'NT' }],
    departureTime: '6:45 PM',
    departureTimestamp: Date.now() + 2700000,
    dropZone: 'Near Ghatkopar Station',
    rating: 4.7,
    status: 'active',
    distanceAway: '7 mins away',
    notifyOnRequest: true,
    autoAcceptPastRiders: false,
    zoneMatchType: 'expanded_zone',
  },
];

export const communities: Community[] = [
  {
    id: 'c1', name: 'TCS - Powai', company: 'TCS',
    location: 'Powai IT Park', building: 'Olympus A & B',
    activePools: 42, lookingForPool: 128, totalMembers: 450,
    isJoined: true, isVerified: true,
    logoInitial: 'T', logoColor: '#1d3989', logoBg: '#dce1ff',
    adminIds: ['admin1'],
  },
  {
    id: 'c2', name: 'Deloitte - Hiranandani', company: 'Deloitte',
    location: 'Hiranandani Gardens', building: 'Kensington Wing',
    activePools: 18, lookingForPool: 56, totalMembers: 210,
    isJoined: false, isVerified: true,
    logoInitial: 'D', logoColor: '#264191', logoBg: '#e5eeff',
    adminIds: ['admin2'],
  },
  {
    id: 'c3', name: 'Wipro - Powai', company: 'Wipro',
    location: 'Powai IT Park', building: 'Building C',
    activePools: 9, lookingForPool: 33, totalMembers: 180,
    isJoined: false, isVerified: true,
    logoInitial: 'W', logoColor: '#005236', logoBg: '#d1fae5',
    adminIds: ['admin3'],
  },
];

export const communityFeed: CommunityFeedItem[] = [
  {
    id: 'f1', userId: 'u8', userInitials: 'AK', userName: 'Amit K.',
    action: 'hosting', description: 'Car · 3 seats · 6:15 PM · Towards Thane',
    timestamp: new Date().toISOString(), minutesAgo: 2,
  },
  {
    id: 'f2', userId: 'u9', userInitials: 'SR', userName: 'Sneha R.',
    action: 'completed', description: 'Dropped 2 colleagues near Andheri',
    timestamp: new Date().toISOString(), minutesAgo: 18,
  },
  {
    id: 'f3', userId: 'u10', userInitials: 'VN', userName: 'Vikram N.',
    action: 'hosting', description: 'Car · 2 seats · 7:00 PM · Towards Mulund',
    timestamp: new Date().toISOString(), minutesAgo: 35,
  },
];

export const rideHistory: RideHistory[] = [
  {
    id: 'r1', date: '2024-10-24', dateLabel: '24', monthLabel: 'OCT',
    title: 'Office to Home', partnerName: 'Rohan Mehta', partnerInitials: 'RM',
    dropLocation: 'Andheri East', status: 'completed', amount: 0,
    rating: 5, wasHost: false, rideCode: 'ZP-4821', vehicleType: 'car_4',
  },
  {
    id: 'r2', date: '2024-10-22', dateLabel: '22', monthLabel: 'OCT',
    title: 'Home to Hitech City', partnerName: 'Sonal Jain', partnerInitials: 'SJ',
    dropLocation: 'Powai IT Park', status: 'completed', amount: 0,
    rating: 5, wasHost: true, rideCode: 'ZP-3315', vehicleType: 'car_4',
  },
  {
    id: 'r3', date: '2024-10-20', dateLabel: '20', monthLabel: 'OCT',
    title: 'Office to Home', partnerName: 'Anish K.', partnerInitials: 'AK',
    dropLocation: 'Ghatkopar', status: 'completed', amount: 0,
    rating: 4, wasHost: false, rideCode: 'ZP-7743', vehicleType: 'car_4',
  },
  {
    id: 'r4', date: '2024-10-18', dateLabel: '18', monthLabel: 'OCT',
    title: 'Office to Home', partnerName: 'Priya S.', partnerInitials: 'PS',
    dropLocation: 'Andheri West', status: 'completed', amount: 0,
    rating: 5, wasHost: true, rideCode: 'ZP-9102', vehicleType: 'car_4',
  },
];

export const pendingRequests: PoolRequest[] = [
  {
    id: 'req1', hostId: 'u1', requesterId: 'u20',
    requesterName: 'Priya Verma', requesterInitials: 'PV',
    requesterGender: 'female', etaMinutes: 5,
    status: 'pending', createdAt: new Date().toISOString(),
  },
];
