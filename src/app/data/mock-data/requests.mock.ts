import { LandRequest } from 'src/app/core/models/request.model';

export const MOCK_REQUESTS: LandRequest[] = [
  {
    id: 'req-1',
    landId: 'land-1',
    farmerId: 'user-1',
    nationalId: '1234567890',
    requestType: 'investment',
    duration: 60,
    proposedPrice: 480000,
    businessPlan: {
      ar: 'خطة عمل متكاملة لزراعة الخضروات العضوية وتصديرها للأسواق المحلية والعربية. المشروع يشمل إنشاء بيوت بلاستيكية حديثة ونظام ري متطور.',
      en: 'Comprehensive business plan for organic vegetable cultivation and export to local and Arab markets. Project includes modern greenhouses and advanced irrigation system.'
    },
    experience: '10 سنوات في الزراعة العضوية',
    previousProjects: 'مشروع زراعي ناجح في محافظة إربد',
    status: 'approved',
    createdAt: new Date('2023-11-15'),
    reviewedBy: 'user-5',
    reviewedAt: new Date('2023-11-20'),
    notes: 'تمت الموافقة بعد مراجعة خطة العمل والمستندات'
  },
  {
    id: 'req-2',
    landId: 'land-2',
    farmerId: 'user-2',
    nationalId: '2345678901',
    requestType: 'rent',
    duration: 12,
    proposedPrice: 4800,
    businessPlan: {
      ar: 'زراعة الخضروات الموسمية (طماطم، خيار، فلفل) لمدة سنة واحدة.',
      en: 'Seasonal vegetable cultivation (tomatoes, cucumbers, peppers) for one year.'
    },
    experience: '5 سنوات في الزراعة',
    previousProjects: 'مشروع صغير في عمان',
    status: 'pending',
    createdAt: new Date('2024-01-05'),
    notes: ''
  },
  {
    id: 'req-3',
    landId: 'land-4',
    farmerId: 'user-1',
    nationalId: '1234567890',
    requestType: 'investment',
    duration: 120,
    proposedPrice: 950000,
    businessPlan: {
      ar: 'مشروع زراعي متكامل لزراعة القمح والشعير على مساحة 100 دونم. المشروع يتضمن شراء معدات زراعية حديثة وتوظيف عمالة محلية.',
      en: 'Integrated agricultural project for wheat and barley cultivation on 100 donums. Project includes modern agricultural equipment and local workforce.'
    },
    experience: '10 سنوات',
    previousProjects: 'عدة مشاريع زراعية ناجحة في الشمال',
    status: 'under_review',
    createdAt: new Date('2023-12-01'),
    reviewedBy: 'user-6',
    notes: 'قيد المراجعة من قبل اللجنة الفنية'
  },
  {
    id: 'req-4',
    landId: 'land-1',
    farmerId: 'user-2',
    nationalId: '2345678901',
    requestType: 'investment',
    duration: 48,
    proposedPrice: 450000,
    businessPlan: {
      ar: 'مشروع زراعة الفواكه العضوية',
      en: 'Organic fruit farming project'
    },
    experience: '3 سنوات',
    status: 'rejected',
    createdAt: new Date('2023-10-10'),
    reviewedBy: 'user-5',
    reviewedAt: new Date('2023-10-15'),
    rejectionReason: 'خطة العمل غير كافية والخبرة محدودة'
  },
  {
    id: 'req-5',
    landId: 'land-7',
    farmerId: 'user-1',
    nationalId: '1234567890',
    requestType: 'rent',
    duration: 24,
    proposedPrice: 80000,
    businessPlan: {
      ar: 'استثمار أشجار الزيتون الموجودة وتحسين إنتاجيتها',
      en: 'Invest in existing olive trees and improve productivity'
    },
    experience: '10 سنوات',
    previousProjects: 'مشروع زيتون ناجح',
    status: 'approved',
    createdAt: new Date('2023-09-25'),
    reviewedBy: 'user-5',
    reviewedAt: new Date('2023-09-30')
  }
];