import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/PolicyPage";
import { BUSINESS, fullAddressAr } from "@/lib/store";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "من نحن | أصداف للحقائب" }, { name: "description", content: "تعرف على مؤسسة اصداف جاد الخير التجارية ومتجر أصداف للحقائب." }, { property: "og:title", content: "من نحن | أصداف للحقائب" }, { property: "og:description", content: "تعرف على مؤسسة اصداف جاد الخير التجارية ومتجر أصداف للحقائب." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <PolicyPage title="من نحن">
      <p>متجر «{BUSINESS.storeName}» هو المتجر الإلكتروني الرسمي لـ <b>{BUSINESS.nameAr}</b>، مؤسسة سعودية مسجلة لدى وزارة التجارة بالرقم الوطني الموحد <b>{BUSINESS.crNumber}</b> بتاريخ {BUSINESS.crIssueDate}.</p>
      <p>نتخصص في بيع حقائب السفر الصلبة والقماشية، وحقائب الظهر والعمل، والحقائب النسائية، ومنظمات وإكسسوارات السفر، مع التوصيل لجميع مناطق المملكة العربية السعودية.</p>
      <h2>بيانات المنشأة</h2>
      <ul>
        <li>الاسم التجاري: {BUSINESS.nameAr} ({BUSINESS.nameEn})</li>
        <li>نوع الكيان: مؤسسة — حالة السجل: نشط</li>
        <li>العنوان الوطني: {fullAddressAr}</li>
        <li>الجوال: <span dir="ltr">{BUSINESS.phone}</span> — البريد: {BUSINESS.email}</li>
      </ul>
    </PolicyPage>
  ),
});
