import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { LanguageService } from 'src/app/core/services/language.service';
import { LandsApiService } from 'src/app/data/services/lands-api.service';
import { Land } from 'src/app/core/models/land.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('{{delay}}ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ], { params: { delay: 0 } })
    ]),
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('{{delay}}ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ], { params: { delay: 0 } })
    ])
  ]
})
export class HomeComponent implements OnInit {
  featuredLands: Land[] = [];
  filteredLands: Land[] = [];
  loading = true;
  showScrollTop = false;
  selectedFilter = 'all';

  // Animated stats
  animatedStats = {
    lands: 0,
    users: 0
  };



  features = [
    { 
      icon: 'search', 
      title: 'HOME.FEATURE_SEARCH', 
      description: 'HOME.FEATURE_SEARCH_DESC',
      expanded: false,
      hasMore: false
    },
    { 
      icon: 'verified', 
      title: 'HOME.FEATURE_VERIFIED', 
      description: 'HOME.FEATURE_VERIFIED_DESC',
      expanded: false,
      hasMore: false
    },
    { 
      icon: 'speed', 
      title: 'HOME.FEATURE_FAST', 
      description: 'HOME.FEATURE_FAST_DESC',
      expanded: false,
      hasMore: false
    },
    { 
      icon: 'support', 
      title: 'HOME.FEATURE_SUPPORT', 
      description: 'HOME.FEATURE_SUPPORT_DESC',
      expanded: false,
      hasMore: false
    }
  ];

  stats = [
    { icon: 'landscape', value: '500', label: 'HOME.STAT_LANDS', animatedValue: 0, progress: 85 },
    { icon: 'people', value: '1000', label: 'HOME.STAT_USERS', animatedValue: 0, progress: 92 },
    { icon: 'check_circle', value: '300', label: 'HOME.STAT_DEALS', animatedValue: 0, progress: 78 },
    { icon: 'star', value: '4.8', label: 'HOME.STAT_RATING', animatedValue: 0, progress: 96 }
  ];

  // Testimonials
  testimonials = [
    {
      text: 'تجربة رائعة! تمكنت من العثور على الأرض المثالية لمشروعي الزراعي بسهولة وسرعة.',
      name: 'محمد أحمد',
      role: 'مزارع',
      rating: 5
    },
    {
      text: 'منصة احترافية وموثوقة. استطعت تضمين أرضي بكل شفافية وأمان.',
      name: 'فاطمة خالد',
      role: 'صاحبة أرض',
      rating: 5
    },
    {
      text: 'خدمة عملاء ممتازة ودعم فني متواصل. أنصح بها بشدة.',
      name: 'عمر حسين',
      role: 'مستثمر',
      rating: 5
    }
  ];
  currentTestimonial = 0;

  // FAQs
  faqs = [
    {
      question: 'كيف يمكنني التسجيل في المنصة؟',
      answer: 'يمكنك التسجيل بسهولة من خلال النقر على زر "تسجيل جديد" وملء النموذج بالمعلومات المطلوبة.'
    },
    {
      question: 'هل المنصة آمنة وموثوقة؟',
      answer: 'نعم، المنصة معتمدة من وزارة الزراعة ونستخدم أعلى معايير الأمان لحماية بياناتك.'
    },
    {
      question: 'ما هي رسوم استخدام المنصة؟',
      answer: 'التسجيل والتصفح مجاني بالكامل. يتم تحديد رسوم رمزية فقط عند إتمام الصفقات.'
    },
    {
      question: 'كم يستغرق الحصول على موافقة؟',
      answer: 'عادة ما تستغرق عملية الموافقة من 2-5 أيام عمل حسب نوع الطلب.'
    }
  ];

  constructor(
    public languageService: LanguageService,
    private landsService: LandsApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFeaturedLands();
    this.animateStats();
    this.animateCounters();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.showScrollTop = window.pageYOffset > 300;
  }

  loadFeaturedLands(): void {
    this.landsService.getFeaturedLands(6).subscribe({
      next: (lands) => {
        // Add favorited property
        this.featuredLands = lands.map(land => ({
          ...land,
          favorited: false
        } as any));
        this.filteredLands = this.featuredLands;
        this.loading = false;
      }
    });
  }

  animateStats(): void {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = { lands: 500, users: 1000 };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      this.animatedStats.lands = Math.floor(targets.lands * progress);
      this.animatedStats.users = Math.floor(targets.users * progress);

      if (step >= steps) {
        clearInterval(timer);
        this.animatedStats.lands = targets.lands;
        this.animatedStats.users = targets.users;
      }
    }, interval);
  }

  animateCounters(): void {
    setTimeout(() => {
      this.stats.forEach((stat, index) => {
        const target = parseInt(stat.value);
        if (isNaN(target)) return;

        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            stat.animatedValue = target;
            clearInterval(timer);
          } else {
            stat.animatedValue = Math.floor(current);
          }
        }, 30);
      });
    }, 500);
  }

  filterLands(filterValue: string): void {
    this.selectedFilter = filterValue;
    if (filterValue === 'all') {
      this.filteredLands = this.featuredLands;
    } else {
      this.filteredLands = this.featuredLands.filter(
        land => land.landType.toLowerCase() === filterValue
      );
    }
  }

  toggleFavorite(land: any, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    land.favorited = !land.favorited;
  }

  toggleFeature(index: number): void {
    this.features[index].expanded = !this.features[index].expanded;
  }

  viewLand(land: Land): void {
    // Navigate to register page since lands require authentication
    this.router.navigate(['/auth/register']);
  }

  quickView(land: Land, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    // TODO: Implement quick view modal
    alert('معاينة سريعة للأرض: ' + (land.title as any).ar);
  }

  previousTestimonial(): void {
    if (this.currentTestimonial > 0) {
      this.currentTestimonial--;
    }
  }

  nextTestimonial(): void {
    if (this.currentTestimonial < this.testimonials.length - 1) {
      this.currentTestimonial++;
    }
  }

  goToTestimonial(index: number): void {
    this.currentTestimonial = index;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}