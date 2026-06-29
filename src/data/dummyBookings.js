// Dummy data generator - mimics the Figma design's booking records
// so the UI has realistic, browsable content without a real backend.

const LEAD_PAX = [
  'Anand Mishra', 'Sumit Jha', 'Zaheer Khan', 'Gaurav Kapoor', 'Shirish Pandey',
  'Ravi Sharma', 'Arjun Verma', 'Karan Singh', 'Irfan Khan', 'Vikram Mehta',
  'Priya Nair', 'Neha Gupta', 'Rohit Bhatia', 'Simran Kaur', 'Aditya Rao',
  'Meera Iyer', 'Farhan Ali', 'Divya Menon', 'Yash Manocha', 'Sara Khan',
];

const SERVICES = [
  { label: 'Flight', icon: 'flight', tag: null },
  { label: 'Accomodation', icon: 'hotel', tag: null },
  { label: 'UAE', icon: 'explore', tag: 'Explore UAE' },
  { label: 'Transportation', icon: 'transport', tag: null },
  { label: 'Activity', icon: 'activity', tag: null },
  { label: 'Visa', icon: 'visa', tag: null },
];

const OWNERS = [
  { code: 'AS', name: 'Ansh Sharma', color: '#EF4444' },
  { code: 'AK', name: 'Akhil Kumar', color: '#9333EA' },
  { code: 'SR', name: 'Sara Reddy', color: '#2563EB' },
  { code: 'VG', name: 'Vivek Gupta', color: '#0891B2' },
];

const PAYMENT_STATUSES = ['Paid', 'Partially Paid', 'Pending'];
const BOOKING_STATUSES = ['approved', 'pending', 'rejected'];

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const rand = seededRandom(42);

function pick(arr) {
  return arr[Math.floor(rand() * arr.length)];
}

function pad(num, size) {
  return String(num).padStart(size, '0');
}

export function generateBookings(count = 78) {
  const bookings = [];
  const prefixes = ['OS', 'LI', 'U'];

  for (let i = 0; i < count; i++) {
    const prefix = pick(prefixes);
    const service = pick(SERVICES);
    const paymentStatus = pick(PAYMENT_STATUSES);
    const bookingStatus = i < 62 ? 'approved' : pick(BOOKING_STATUSES);
    const amount = Math.round((15000 + rand() * 40000) / 10) * 10;
    const day = 3 + Math.floor(rand() * 10);
    const owner1 = pick(OWNERS);
    let owner2 = pick(OWNERS);
    while (owner2.code === owner1.code) owner2 = pick(OWNERS);

    bookings.push({
      id: `${prefix}-ABC${12 + i}`,
      leadPax: pick(LEAD_PAX),
      travelDate: `${pad(day, 2)} Mar '26`,
      bookingDate: `${pad(Math.max(1, day - 5), 2)} Feb '26`,
      service: service.label,
      serviceIcon: service.icon,
      serviceTag: service.tag,
      paymentStatus: bookingStatus === 'approved' || bookingStatus === 'pending' && false ? paymentStatus : (bookingStatus === 'approved' ? paymentStatus : 'Pending'),
      bookingStatus, // approved | pending | rejected
      amount,
      owners: [owner1, owner2],
      hasVoucher: rand() > 0.15,
      hasTasks: rand() > 0.2,
      deleted: false,
      createdAt: Date.now() - i * 1000 * 60 * 60,
    });
  }
  return bookings;
}

// A handful of deleted bookings for the Deleted tab
export function generateDeletedBookings() {
  const names = ['Ravi Sharma', 'Arjun Verma', 'Karan Singh', 'Irfan Khan', 'Vikram Mehta'];
  const services = [
    { label: 'Flight', tag: null },
    { label: 'Accomodation', tag: null },
    { label: 'UAE', tag: 'Explore UAE' },
    { label: 'Flight', tag: null },
    { label: 'Flight', tag: null },
  ];
  const statuses = ['Paid', 'Partially Paid', 'Pending', 'Pending', 'Paid'];
  const prefixes = ['OS-ABC22', 'OS-ABC23', 'LI-ABC32', 'OS-ABC34', 'OS-ABC45'];

  return prefixes.map((id, i) => ({
    id,
    leadPax: names[i],
    travelDate: "05 Mar '26",
    service: services[i].label,
    serviceTag: services[i].tag,
    paymentStatus: statuses[i],
    bookingStatus: 'deleted',
    amount: 24580,
    owners: [
      { code: 'AS', name: 'Ansh Sharma', color: '#EF4444' },
      { code: 'AK', name: 'Akhil Kumar', color: '#9333EA' },
    ],
    hasVoucher: true,
    hasTasks: true,
    deleted: true,
  }));
}

export const OWNER_LIST = OWNERS;
export const SERVICE_LIST = SERVICES;
