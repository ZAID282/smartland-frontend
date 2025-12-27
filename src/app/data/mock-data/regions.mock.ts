export interface Governorate {
  id: string;
  name: { ar: string; en: string };
  cities: City[];
}

export interface City {
  id: string;
  name: { ar: string; en: string };
}

export const JORDAN_GOVERNORATES: Governorate[] = [
  {
    id: 'amman',
    name: { ar: 'عمان', en: 'Amman' },
    cities: [
      { id: 'amman-city', name: { ar: 'عمان', en: 'Amman' } },
      { id: 'wadi-seer', name: { ar: 'وادي السير', en: 'Wadi Al-Seer' } },
      { id: 'sahab', name: { ar: 'سحاب', en: 'Sahab' } },
      { id: 'marka', name: { ar: 'ماركا', en: 'Marka' } },
      { id: 'naour', name: { ar: 'ناعور', en: 'Na\'our' } }
    ]
  },
  {
    id: 'irbid',
    name: { ar: 'إربد', en: 'Irbid' },
    cities: [
      { id: 'irbid-city', name: { ar: 'إربد', en: 'Irbid' } },
      { id: 'ramtha', name: { ar: 'الرمثا', en: 'Ramtha' } },
      { id: 'koura', name: { ar: 'الكورة', en: 'Koura' } },
      { id: 'bani-kenana', name: { ar: 'بني كنانة', en: 'Bani Kinana' } },
      { id: 'taybeh', name: { ar: 'الطيبة', en: 'Al-Taybeh' } }
    ]
  },
  {
    id: 'zarqa',
    name: { ar: 'الزرقاء', en: 'Zarqa' },
    cities: [
      { id: 'zarqa-city', name: { ar: 'الزرقاء', en: 'Zarqa' } },
      { id: 'russeifa', name: { ar: 'الرصيفة', en: 'Russeifa' } },
      { id: 'hashemite', name: { ar: 'الهاشمية', en: 'Hashemite' } },
      { id: 'azraq', name: { ar: 'الأزرق', en: 'Azraq' } }
    ]
  },
  {
    id: 'balqa',
    name: { ar: 'البلقاء', en: 'Balqa' },
    cities: [
      { id: 'salt', name: { ar: 'السلط', en: 'Salt' } },
      { id: 'deir-alla', name: { ar: 'دير علا', en: 'Deir Alla' } },
      { id: 'fuheis', name: { ar: 'الفحيص', en: 'Fuheis' } },
      { id: 'shuna', name: { ar: 'الشونة', en: 'Shuna' } }
    ]
  },
  {
    id: 'mafraq',
    name: { ar: 'المفرق', en: 'Mafraq' },
    cities: [
      { id: 'mafraq-city', name: { ar: 'المفرق', en: 'Mafraq' } },
      { id: 'badia-north', name: { ar: 'البادية الشمالية', en: 'Northern Badia' } },
      { id: 'ruwaished', name: { ar: 'الرويشد', en: 'Ruwaished' } }
    ]
  },
  {
    id: 'jerash',
    name: { ar: 'جرش', en: 'Jerash' },
    cities: [
      { id: 'jerash-city', name: { ar: 'جرش', en: 'Jerash' } },
      { id: 'burma', name: { ar: 'برما', en: 'Burma' } },
      { id: 'sakeb', name: { ar: 'ساكب', en: 'Sakeb' } }
    ]
  },
  {
    id: 'ajloun',
    name: { ar: 'عجلون', en: 'Ajloun' },
    cities: [
      { id: 'ajloun-city', name: { ar: 'عجلون', en: 'Ajloun' } },
      { id: 'ein-jana', name: { ar: 'عين جنا', en: 'Ein Jana' } },
      { id: 'kofranja', name: { ar: 'كفرنجة', en: 'Kofranja' } }
    ]
  },
  {
    id: 'madaba',
    name: { ar: 'مادبا', en: 'Madaba' },
    cities: [
      { id: 'madaba-city', name: { ar: 'مادبا', en: 'Madaba' } },
      { id: 'dhiban', name: { ar: 'ذيبان', en: 'Dhiban' } }
    ]
  },
  {
    id: 'karak',
    name: { ar: 'الكرك', en: 'Karak' },
    cities: [
      { id: 'karak-city', name: { ar: 'الكرك', en: 'Karak' } },
      { id: 'mazar', name: { ar: 'المزار', en: 'Mazar' } },
      { id: 'qatraneh', name: { ar: 'القطرانة', en: 'Qatraneh' } }
    ]
  },
  {
    id: 'tafilah',
    name: { ar: 'الطفيلة', en: 'Tafilah' },
    cities: [
      { id: 'tafilah-city', name: { ar: 'الطفيلة', en: 'Tafilah' } },
      { id: 'busayra', name: { ar: 'بصيرا', en: 'Busayra' } }
    ]
  },
  {
    id: 'maan',
    name: { ar: 'معان', en: 'Ma\'an' },
    cities: [
      { id: 'maan-city', name: { ar: 'معان', en: 'Ma\'an' } },
      { id: 'petra', name: { ar: 'البتراء', en: 'Petra' } },
      { id: 'shoubak', name: { ar: 'الشوبك', en: 'Shoubak' } }
    ]
  },
  {
    id: 'aqaba',
    name: { ar: 'العقبة', en: 'Aqaba' },
    cities: [
      { id: 'aqaba-city', name: { ar: 'العقبة', en: 'Aqaba' } },
      { id: 'quweira', name: { ar: 'القويرة', en: 'Quweira' } }
    ]
  }
];