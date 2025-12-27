# 🌾 SmartLand Platform

<div align="center">

![SmartLand Logo](src/assets/images/logo.png)

**منصة ذكية لإدارة وتضمين الأراضي الزراعية في الأردن**

[![Angular](https://img.shields.io/badge/Angular-13-red?logo=angular)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.6-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Material](https://img.shields.io/badge/Material-13-blue?logo=material-ui)](https://material.angular.io/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[English](#english) | [العربية](#arabic)

</div>

---

## <a name="arabic"></a>🇯🇴 العربية

### 📖 نظرة عامة

**SmartLand** هي منصة ويب حديثة مصممة لتسهيل عملية إدارة وتضمين الأراضي الزراعية في الأردن. تربط المنصة بين المزارعين والمستثمرين وأصحاب الأراضي ومسؤولي الوزارات لتوفير تجربة سلسة وآمنة.

### ✨ المميزات الرئيسية

#### 👥 أنواع المستخدمين

1. **👨‍🌾 المزارع / المستثمر**
   - تصفح الأراضي المتاحة
   - تصفية متقدمة حسب الموقع والمساحة والسعر
   - طلب تضمين الأراضي
   - متابعة حالة الطلبات

2. **🏡 صاحب الأرض**
   - إضافة وإدارة الأراضي
   - استقبال ومراجعة الطلبات
   - تحديث بيانات الأراضي
   - متابعة الإحصائيات

3. **🏛️ مسؤول وزارة الأراضي**
   - مراجعة الأراضي المضافة
   - الموافقة أو رفض الطلبات
   - التحقق من الأرقام الوطنية
   - إدارة الأراضي الحكومية

4. **⚙️ مدير النظام**
   - إدارة المستخدمين والصلاحيات
   - عرض التقارير والإحصائيات
   - مراقبة النشاطات
   - إدارة إعدادات النظام

### 🎨 التقنيات المستخدمة

- **Frontend Framework**: Angular 13
- **UI Library**: Angular Material
- **Styling**: SCSS with custom design system
- **Maps**: Leaflet
- **Charts**: ApexCharts
- **Internationalization**: ngx-translate
- **State Management**: RxJS
- **HTTP Client**: Angular HttpClient

### 🚀 البدء السريع

#### المتطلبات الأساسية

```bash
Node.js >= 14.x
npm >= 6.x
Angular CLI 13
```

#### التثبيت

```bash
# 1. استنساخ المشروع
git clone https://github.com/ZAID282/smartland-platform.git
cd smartland-platform

# 2. تثبيت المكتبات
npm install

# 3. تشغيل المشروع
ng serve

# 4. فتح المتصفح
# انتقل إلى http://localhost:4200
```

#### حسابات تجريبية

| النوع | البريد الإلكتروني | كلمة المرور |
|------|-------------------|--------------|
| مزارع | farmer@smartland.jo | password123 |
| صاحب أرض | owner@smartland.jo | password123 |
| مسؤول وزارة | ministry@smartland.jo | password123 |
| مدير | admin@smartland.jo | password123 |

### 📁 هيكل المشروع

```
src/
├── app/
│   ├── core/                 # الخدمات الأساسية والحراس
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   └── services/
│   │
│   ├── shared/               # المكونات المشتركة
│   │   ├── components/
│   │   ├── directives/
│   │   ├── pipes/
│   │   └── material.module.ts
│   │
│   ├── features/             # وحدات الميزات
│   │   ├── auth/
│   │   ├── farmer/
│   │   ├── landowner/
│   │   ├── ministry/
│   │   ├── admin/
│   │   └── public/
│   │
│   └── data/                 # البيانات الوهمية والخدمات
│       ├── services/
│       └── mock-data/
│
├── assets/
│   ├── i18n/                 # ملفات الترجمة
│   ├── images/
│   └── styles/               # الأنماط العامة
│
└── environments/             # إعدادات البيئة
```

### 🌍 الدعم متعدد اللغات

المنصة تدعم اللغتين:
- 🇸🇦 **العربية** (RTL)
- 🇬🇧 **الإنجليزية** (LTR)

مع إمكانية التبديل الفوري بين اللغات.

### 📱 التصميم المتجاوب

- 💻 **سطح المكتب** (1440px+)
- 📱 **التابلت** (768px - 1024px)
- 📱 **الهاتف المحمول** (320px - 768px)

### 🔐 الأمان

- مصادقة JWT
- حراس المسارات (Route Guards)
- تحقق من الأرقام الوطنية
- صلاحيات حسب الدور (Role-based Access)

### 📊 البيانات الوهمية

حالياً المشروع يستخدم بيانات وهمية (Mock Data) لأغراض التطوير والعرض. يمكن التبديل إلى API حقيقي بسهولة عن طريق تغيير إعداد واحد:

```typescript
// src/environments/environment.ts
export const environment = {
  useMockData: false, // غيّر إلى false للاتصال بـ API
  apiUrl: 'https://your-api-url.com'
};
```

### 🛠️ أوامر البناء

```bash
# التطوير
ng serve

# البناء للإنتاج
ng build --configuration production

# الاختبار
ng test

# فحص الكود
ng lint
```

### 📦 الربط بـ API

جميع الخدمات جاهزة للربط بـ API. كل ما عليك:

1. إنشاء API Backend (Node.js, Laravel, .NET, إلخ)
2. تحديث `environment.ts`:
   ```typescript
   useMockData: false
   apiUrl: 'https://your-api.com'
   ```
3. الخدمات ستتحول تلقائياً للـ API

### 📝 الترخيص

هذا المشروع مرخص تحت [MIT License](LICENSE)

### 👨‍💻 المطور


### 🙏 شكر وتقدير

- Angular Team
- Material Design
- المجتمع المفتوح المصدر

---

## <a name="english"></a>🇬🇧 English

### 📖 Overview

**SmartLand** is a modern web platform designed to facilitate the management and investment of agricultural lands in Jordan. The platform connects farmers, investors, landowners, and ministry officials to provide a seamless and secure experience.

### ✨ Key Features

- 🌾 **Land Management**: Add, edit, and manage agricultural lands
- 🔍 **Advanced Search**: Filter lands by location, area, price, and features
- 📝 **Request System**: Submit and track land investment requests
- 🏛️ **Ministry Verification**: Official verification and approval process
- 📊 **Analytics**: Comprehensive statistics and reports
- 🌍 **Bilingual**: Full support for Arabic and English
- 📱 **Responsive**: Works on all devices

### 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/ZAID282/smartland-platform.git

# Install dependencies
cd smartland-platform
npm install

# Start development server
ng serve

# Open browser
# Navigate to http://localhost:4200
```

### 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Farmer | farmer@smartland.jo | password123 |
| Landowner | owner@smartland.jo | password123 |
| Ministry | ministry@smartland.jo | password123 |
| Admin | admin@smartland.jo | password123 |

### 🛠️ Built With

- Angular 13
- Angular Material
- TypeScript
- RxJS
- Leaflet Maps
- ApexCharts
- ngx-translate

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### 👨‍💻 Author

**ZAID**

---

<div align="center">

Made with ❤️ for Jordan 🇯🇴

**SmartLand Platform** © 2025

</div>