import { User } from 'src/app/core/models/user.model';

export const MOCK_USERS: User[] = [
  // Farmers
  {
    id: 'user-1',
    email: 'farmer@smartland.jo',
    name: { ar: 'أحمد محمود', en: 'Ahmad Mahmoud' },
    nationalId: '1234567890',
    phone: '+962791234567',
    role: 'farmer',
    avatar: 'assets/images/avatars/farmer1.jpg',
    isVerified: true,
    isActive: true,
    address: {
      governorate: 'Irbid',
      city: 'Irbid',
      street: 'King Abdullah Street'
    },
    createdAt: new Date('2023-01-15'),
    lastLogin: new Date('2024-01-09')
  },
  {
    id: 'user-2',
    email: 'investor@smartland.jo',
    name: { ar: 'سارة العلي', en: 'Sara Al-Ali' },
    nationalId: '2345678901',
    phone: '+962792345678',
    role: 'farmer',
    avatar: 'assets/images/avatars/farmer2.jpg',
    isVerified: true,
    isActive: true,
    address: {
      governorate: 'Amman',
      city: 'Amman',
      street: 'Zahran Street'
    },
    createdAt: new Date('2023-02-20'),
    lastLogin: new Date('2024-01-08')
  },
  
  // Landowners
  {
    id: 'user-3',
    email: 'owner@smartland.jo',
    name: { ar: 'محمد الخطيب', en: 'Mohammad Al-Khatib' },
    nationalId: '3456789012',
    phone: '+962793456789',
    role: 'landowner',
    avatar: 'assets/images/avatars/owner1.jpg',
    isVerified: true,
    isActive: true,
    address: {
      governorate: 'Balqa',
      city: 'Salt',
      street: 'Main Street'
    },
    createdAt: new Date('2023-03-10'),
    lastLogin: new Date('2024-01-09')
  },
  {
    id: 'user-4',
    email: 'owner2@smartland.jo',
    name: { ar: 'فاطمة حسن', en: 'Fatima Hassan' },
    nationalId: '4567890123',
    phone: '+962794567890',
    role: 'landowner',
    avatar: 'assets/images/avatars/owner2.jpg',
    isVerified: true,
    isActive: true,
    address: {
      governorate: 'Jerash',
      city: 'Jerash',
      street: 'South Street'
    },
    createdAt: new Date('2023-04-05'),
    lastLogin: new Date('2024-01-07')
  },

  // Ministry Officers
  {
    id: 'user-5',
    email: 'ministry@smartland.jo',
    name: { ar: 'خالد الأحمد', en: 'Khaled Al-Ahmad' },
    nationalId: '5678901234',
    phone: '+962795678901',
    role: 'ministry',
    avatar: 'assets/images/avatars/ministry1.jpg',
    isVerified: true,
    isActive: true,
    address: {
      governorate: 'Amman',
      city: 'Amman',
      street: 'Government Complex'
    },
    createdAt: new Date('2023-01-05'),
    lastLogin: new Date('2024-01-09'),
    permissions: ['verify_lands', 'approve_lands', 'approve_requests']
  },
  {
    id: 'user-6',
    email: 'ministry2@smartland.jo',
    name: { ar: 'ليلى السعدي', en: 'Laila Al-Saadi' },
    nationalId: '6789012345',
    phone: '+962796789012',
    role: 'ministry',
    avatar: 'assets/images/avatars/ministry2.jpg',
    isVerified: true,
    isActive: true,
    address: {
      governorate: 'Amman',
      city: 'Amman',
      street: 'Government Complex'
    },
    createdAt: new Date('2023-02-01'),
    lastLogin: new Date('2024-01-08'),
    permissions: ['verify_lands', 'approve_lands', 'manage_government_lands']
  },

  // Admins
  {
    id: 'user-7',
    email: 'admin@smartland.jo',
    name: { ar: 'عمر الحسيني', en: 'Omar Al-Husseini' },
    nationalId: '7890123456',
    phone: '+962797890123',
    role: 'admin',
    avatar: 'assets/images/avatars/admin1.jpg',
    isVerified: true,
    isActive: true,
    address: {
      governorate: 'Amman',
      city: 'Amman',
      street: 'IT Complex'
    },
    createdAt: new Date('2022-12-01'),
    lastLogin: new Date('2024-01-09'),
    permissions: ['full_access']
  }
];
