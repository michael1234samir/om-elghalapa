import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  signal,
  ViewChild,
  viewChild,
} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-main',
  styleUrls: ['./main.css', 'main2.css'],
  templateUrl: './main.html',
})
export class Main implements OnInit {
  // service=inject(service)
  // @ViewChild('card') myelement!: ElementRef;
  // body = this.myelement.nativeElement.querySelector('.body');
  // elements = this.body.querySelectorAll('');
  // ngAfterViewInit(): void {
  // this.elements.forEach((e) => {
  // });
  cards = signal<card[]>([
    { firsth3: 'إجمالي الأسر المسجلة', bodyh1: 148, bodyspan: 'أسرة', p: 'محدثة لشهر مارس' },
    {
      firsth3: 'الأسر التي لديها احتياجات',
      bodyh1: 5,
      bodyspan: 'أسرة',
      p: '33.8% من إجمالي الأسر',
    },
    {
      firsth3: 'الأسر في المناطق الخمس',
      bodyh1: 48,
      bodyspan: 'مناطق رعوية',
      p: 'تغطية كاملة لمدينة ملوي',
    },
    {
      firsth3: 'الاحتياجات التي لم تُلبَّ بعد',
      bodyh1: 73,
      bodyspan: 'احتياجاً',
      p: 'تتطلب متابعة عاجلة',
    },
  ]);
  precens = signal<precen[]>([
    { familyNum: 34, precen: 24, name: 'حى شمال', color: ' #0f2547' },
    { familyNum: 28, precen: 20, name: 'حى جنوب', color: ' #fe932c' },
    { familyNum: 31, precen: 22, name: 'حى شرق', color: ' #00a06f' },
    { familyNum: 25, precen: 17, name: 'حى غرب', color: ' #4b5e84' },
    { familyNum: 24, precen: 17, name: 'حى البلد', color: ' #904d00' },
  ]);
  navs2 = signal<nav[]>([
    {
      img: '/navs/_5.png',
      name: 'إضافة أسرة جديدة',
      color: '#ffede1',
    },
    {
      img: '/navs/_3.png',
      name: 'عرض الأسر المسجلة',
      color: '#ebf0ff',
    },
    {
      img: '/navs/_6.png',
      color: '#c5fde5',

      name: 'المناطق الخمس',
    },
    {
      img: '/navs/_1.png',
      color: '#ffeacea',
      name: 'الاحتياجات',
    },
    {
      img: '/navs/_5.png',
      color: '#eceef0',

      name: 'التقارير والإحصائيات',
    },
    {
      img: '/navs/_2.png',
      color: '#ebf0ff',

      name: 'إدارة الخدام',
    },
  ]);
  navs = signal<any>([
    'إضافة أسرة جديدة',
    'عرض الأسر المسجلة',
    'المناطق الخمس',
    'الاحتياجات',
    'التقارير والإحصائيات',
    'إدارة الخدام',
  ]);
  ngOnInit(): void {}
}
