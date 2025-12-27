import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  statistics = [
    { icon: 'group', value: '5000+', label: 'مستخدم نشط' },
    { icon: 'landscape', value: '1200+', label: 'قطعة أرض' },
    { icon: 'handshake', value: '800+', label: 'صفقة ناجحة' },
    { icon: 'verified', value: '98%', label: 'رضا العملاء' }
  ];

  values = [
    {
      icon: 'security',
      title: 'الموثوقية والشفافية',
      description: 'نضمن التحقق من جميع الأراضي والمستخدمين لضمان تجربة آمنة'
    },
    {
      icon: 'speed',
      title: 'السرعة والكفاءة',
      description: 'نسهل عملية الربط بين المزارعين وأصحاب الأراضي بشكل سريع'
    },
    {
      icon: 'support_agent',
      title: 'الدعم المستمر',
      description: 'فريقنا متواجد دائماً لمساعدتك في أي استفسار أو مشكلة'
    },
    {
      icon: 'eco',
      title: 'الاستدامة',
      description: 'نساهم في تعزيز الزراعة المستدامة وتحسين الإنتاج الزراعي'
    }
  ];

  timeline = [
    { year: '2023', title: 'الفكرة والتأسيس', description: 'بدأت الفكرة من حاجة حقيقية لربط المزارعين بأصحاب الأراضي' },
    { year: '2024', title: 'الإطلاق التجريبي', description: 'أطلقنا النسخة التجريبية وبدأنا العمل مع أول 100 مستخدم' },
    { year: '2025', title: 'التوسع والنمو', description: 'وصلنا إلى 5000+ مستخدم وأكثر من 800 صفقة ناجحة' },
    { year: '2026', title: 'المستقبل', description: 'نخطط للتوسع في جميع محافظات المملكة وإضافة خدمات جديدة' }
  ];

  partners = [
    { icon: 'account_balance', name: 'وزارة الزراعة' },
    { icon: 'domain', name: 'غرفة تجارة عمان' },
    { icon: 'agriculture', name: 'جمعية المزارعين' },
    { icon: 'business_center', name: 'بنك التنمية' },
    { icon: 'corporate_fare', name: 'هيئة الاستثمار' },
    { icon: 'apartment', name: 'الاتحاد التعاوني' }
  ];
}