import { Link } from "@tanstack/react-router";
import { BUSINESS, fullAddressAr } from "@/lib/store";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="" width={44} height={44} className="size-11" />
            <div>
              <p className="font-bold">{BUSINESS.nameAr}</p>
              <p className="text-xs opacity-70" dir="ltr">{BUSINESS.nameEn}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-1.5 text-sm opacity-90">
            <li>السجل التجاري (الرقم الوطني الموحد): <b>{BUSINESS.crNumber}</b></li>
            <li>العنوان الوطني: {fullAddressAr}</li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-gold">السياسات</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shipping-policy">سياسة الشحن والتوصيل</Link></li>
            <li><Link to="/refund-policy">سياسة الاسترداد والإلغاء</Link></li>
            <li><Link to="/privacy-policy">سياسة الخصوصية</Link></li>
            <li><Link to="/terms">شروط الخدمة</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-gold">تواصل معنا</p>
          <ul className="space-y-2 text-sm">
            <li>الجوال / خدمة العملاء: <a href={`tel:${BUSINESS.phone}`} dir="ltr" className="font-semibold">{BUSINESS.phone}</a></li>
            <li>البريد: <a href={`mailto:${BUSINESS.email}`} className="font-semibold">{BUSINESS.email}</a></li>
            <li>أوقات العمل: السبت – الخميس، 9 ص – 10 م</li>
            <li><Link to="/contact" className="underline">صفحة اتصل بنا</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-4 text-center text-xs opacity-75">
        © {new Date().getFullYear()} {BUSINESS.nameAr}. جميع الحقوق محفوظة. الأسعار بالريال السعودي وشاملة ضريبة القيمة المضافة 15%.
      </div>
    </footer>
  );
}
