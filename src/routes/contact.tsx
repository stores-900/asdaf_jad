import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock, FileText } from "lucide-react";
import { toast } from "sonner";
import { BUSINESS, fullAddressAr } from "@/lib/store";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "اتصل بنا | أصداف للحقائب" }, { name: "description", content: "تواصل مع خدمة عملاء مؤسسة اصداف جاد الخير التجارية عبر الجوال 0558904378 أو البريد asdafjad@gmail.com." }, { property: "og:title", content: "اتصل بنا | أصداف للحقائب" }, { property: "og:description", content: "تواصل مع خدمة عملاء مؤسسة اصداف جاد الخير التجارية عبر الجوال 0558904378 أو البريد asdafjad@gmail.com." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Contact,
});

function Contact() {
  const items = [
    [Phone, "الجوال / خدمة العملاء", <a href={`tel:${BUSINESS.phone}`} dir="ltr">{BUSINESS.phone}</a>],
    [Mail, "البريد الإلكتروني", <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>],
    [MapPin, "العنوان الوطني", fullAddressAr],
    [FileText, "السجل التجاري", `${BUSINESS.nameAr} — الرقم الوطني الموحد ${BUSINESS.crNumber}`],
    [Clock, "أوقات العمل", "السبت – الخميس، 9 صباحاً – 10 مساءً"],
  ] as const;
  const field = "w-full rounded-lg border bg-background px-3 py-2.5";
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">اتصل بنا</h1>
      <p className="mt-2 text-muted-foreground">يسعدنا تواصلك معنا، ونرد على جميع الاستفسارات خلال 24 ساعة عمل.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <ul className="space-y-3">
          {items.map(([I, t, v]) => (
            <li key={t} className="flex gap-4 rounded-xl border bg-card p-4">
              <I className="size-6 shrink-0 text-accent-foreground" />
              <div className="min-w-0"><p className="text-sm text-muted-foreground">{t}</p><p className="font-semibold break-words">{v}</p></div>
            </li>
          ))}
        </ul>
        <form className="space-y-4 rounded-xl border bg-card p-6" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(`${f.get("msg")}\n\n${f.get("name")} - ${f.get("phone")}`)}`; toast.success("جارٍ فتح بريدك لإرسال الرسالة"); }}>
          <h2 className="font-bold">أرسل لنا رسالة</h2>
          <label className="block space-y-1 text-sm">الاسم<input required name="name" className={field} /></label>
          <label className="block space-y-1 text-sm">رقم الجوال<input required name="phone" dir="ltr" className={field} /></label>
          <label className="block space-y-1 text-sm">الموضوع<input required name="subject" className={field} /></label>
          <label className="block space-y-1 text-sm">الرسالة<textarea required name="msg" rows={4} className={field} /></label>
          <button className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground">إرسال</button>
        </form>
      </div>
    </main>
  );
}
