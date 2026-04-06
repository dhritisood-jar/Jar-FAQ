"use client";

import Link from "next/link";
import SearchBar from "./components/SearchBar";
import VideoCarousel from "./components/VideoCarousel";
import ContactSupport from "./components/ContactSupport";
import TroubleshootingEntry from "./components/TroubleshootingEntry";
import TopIssues from "./components/TopIssues";
import { faqData } from "./data/faqData";
import CategoryIcon from "./components/CategoryIcon";
import { categoryColors } from "./components/categoryColors";
import TrustSection from "./components/TrustSection";
import { useLocale } from "./components/LocaleContext";
import { uiStrings, categoryHeadersHi } from "./data/uiStrings";

const browseTopicIds = [
  "kyc", "upi-id", "payments-savings", "autopay-subscription",
  "withdrawal", "refer-earn", "rewards", "profile", "nominee",
];

const browseProductIds = [
  "jar", "jar-gold", "jar-silver", "loans", "nek", "jar-pay",
];

function getCatName(catId: string, locale: "en" | "hi", enName: string) {
  if (locale === "hi" && categoryHeadersHi[catId]) return categoryHeadersHi[catId].faqCategory;
  return enName;
}

function getCatSubheading(catId: string, locale: "en" | "hi", enHeader: string) {
  if (locale === "hi" && categoryHeadersHi[catId]) return categoryHeadersHi[catId].faqPageHeader;
  return enHeader;
}

export default function Home() {
  const { locale } = useLocale();
  const t = uiStrings[locale];
  const browseTopics = faqData.filter((cat) => browseTopicIds.includes(cat.id));
  const browseProducts = faqData.filter((cat) => browseProductIds.includes(cat.id));

  return (
    <main className="flex-1">
      {/* Hero + Search */}
      <section className="relative py-4 px-4 bg-gradient-to-br from-violet-50 via-white to-blue-50">
        <div className="overflow-hidden absolute inset-0 pointer-events-none">
          <div className="orb-1" />
          <div className="orb-2" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            {t.heroTitle} {t.heroHighlight} {t.heroTitleEnd}
          </h1>
          <SearchBar placeholder={t.searchPlaceholder} />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 pb-12 space-y-10">

        {/* Trust Section */}
        <TrustSection />

        {/* Help Topics */}
        <section className="-mt-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t.helpTopics}</h2>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {/* Row 1: UPI ID/VPA (big) + ID Verification (small) */}
            {(() => {
              const cat = browseTopics.find((c) => c.id === "upi-id")!;
              const cc = categoryColors[cat.id];
              return (
                <Link key={cat.id} href={`/category/${cat.id}`} className="group bento-card bento-card-wide col-span-3 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": cc.bg, "--cat-color": cc.color } as React.CSSProperties}>
                  <CategoryIcon categoryId={cat.id} />
                  <p className="text-sm font-semibold text-gray-800 mt-3">{getCatName(cat.id, locale, cat.faqCategory)} &rsaquo;</p>
                </Link>
              );
            })()}
            {(() => {
              const cat = browseTopics.find((c) => c.id === "kyc")!;
              const cc = categoryColors[cat.id];
              return (
                <Link key={cat.id} href={`/category/${cat.id}`} className="group bento-card col-span-2 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": cc.bg, "--cat-color": cc.color } as React.CSSProperties}>
                  <CategoryIcon categoryId={cat.id} />
                  <p className="text-sm font-semibold text-gray-800 mt-3">{getCatName(cat.id, locale, cat.faqCategory)} &rsaquo;</p>
                </Link>
              );
            })()}

            {/* Row 2: Profile (small) + Payments & Statements (big) */}
            {(() => {
              const cat = browseTopics.find((c) => c.id === "profile")!;
              const cc = categoryColors[cat.id];
              return (
                <Link key={cat.id} href={`/category/${cat.id}`} className="group bento-card col-span-2 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": cc.bg, "--cat-color": cc.color } as React.CSSProperties}>
                  <CategoryIcon categoryId={cat.id} />
                  <p className="text-sm font-semibold text-gray-800 mt-3">{getCatName(cat.id, locale, cat.faqCategory)} &rsaquo;</p>
                </Link>
              );
            })()}
            {(() => {
              const cat = browseTopics.find((c) => c.id === "payments-savings")!;
              const cc = categoryColors[cat.id];
              return (
                <Link key={cat.id} href={`/category/${cat.id}`} className="group bento-card bento-card-wide col-span-3 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": cc.bg, "--cat-color": cc.color } as React.CSSProperties}>
                  <CategoryIcon categoryId={cat.id} />
                  <p className="text-sm font-semibold text-gray-800 mt-3">{getCatName(cat.id, locale, cat.faqCategory)} &rsaquo;</p>
                </Link>
              );
            })()}

            {/* Row 3: Withdrawal (big) + Rewards (small) */}
            {(() => {
              const cat = browseTopics.find((c) => c.id === "withdrawal")!;
              const cc = categoryColors[cat.id];
              return (
                <Link key={cat.id} href={`/category/${cat.id}`} className="group bento-card bento-card-wide col-span-3 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": cc.bg, "--cat-color": cc.color } as React.CSSProperties}>
                  <CategoryIcon categoryId={cat.id} />
                  <p className="text-sm font-semibold text-gray-800 mt-3">{getCatName(cat.id, locale, cat.faqCategory)} &rsaquo;</p>
                </Link>
              );
            })()}
            {(() => {
              const cat = browseTopics.find((c) => c.id === "rewards")!;
              const cc = categoryColors[cat.id];
              return (
                <Link key={cat.id} href={`/category/${cat.id}`} className="group bento-card col-span-2 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": cc.bg, "--cat-color": cc.color } as React.CSSProperties}>
                  <CategoryIcon categoryId={cat.id} />
                  <p className="text-sm font-semibold text-gray-800 mt-3">{getCatName(cat.id, locale, cat.faqCategory)} &rsaquo;</p>
                </Link>
              );
            })()}

            {/* Row 4: Nek Delivery (small) + AutoPay/Subscription (big) */}
            <Link href="/category/nek/sub/tracking-delivery" className="group bento-card col-span-2 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": categoryColors["nek-delivery"].bg, "--cat-color": categoryColors["nek-delivery"].color } as React.CSSProperties}>
              <CategoryIcon categoryId="nek-delivery" />
              <p className="text-sm font-semibold text-gray-800 mt-3">{t.nekDelivery} &rsaquo;</p>
            </Link>
            {(() => {
              const cat = browseTopics.find((c) => c.id === "autopay-subscription")!;
              const cc = categoryColors[cat.id];
              return (
                <Link key={cat.id} href={`/category/${cat.id}`} className="group bento-card bento-card-wide col-span-3 glass-card flex flex-col justify-between p-3 sm:p-5 rounded-2xl min-h-[100px] sm:min-h-[120px] transition-all cursor-pointer" style={{ "--cat-bg": cc.bg, "--cat-color": cc.color } as React.CSSProperties}>
                  <CategoryIcon categoryId={cat.id} />
                  <p className="text-sm font-semibold text-gray-800 mt-3">{getCatName(cat.id, locale, cat.faqCategory)} &rsaquo;</p>
                </Link>
              );
            })()}

            {/* Offers + Report Fraud — same line, equal size */}
            <div className="col-span-5 grid grid-cols-2 gap-2 sm:gap-3">
              <Link href="/category/offers" className="group bento-card glass-card flex items-center gap-3 px-5 py-3 rounded-2xl transition-all cursor-pointer" style={{ "--cat-bg": categoryColors["offers"].bg, "--cat-color": categoryColors["offers"].color } as React.CSSProperties}>
                <CategoryIcon categoryId="offers" />
                <p className="text-sm font-semibold text-gray-800">{locale === "hi" ? "ऑफर्स" : "Offers"} &rsaquo;</p>
              </Link>
              <Link href="/category/report-fraud" className="group bento-card glass-card flex items-center gap-3 px-5 py-3 rounded-2xl transition-all cursor-pointer" style={{ "--cat-bg": categoryColors["report-fraud"].bg, "--cat-color": categoryColors["report-fraud"].color } as React.CSSProperties}>
                <CategoryIcon categoryId="report-fraud" />
                <p className="text-sm font-semibold text-gray-800">{t.reportFraud} &rsaquo;</p>
              </Link>
            </div>

            {/* UPI Help — thin full width */}
            <a href="https://www.upihelp.npci.org.in/" target="_blank" rel="noopener noreferrer" className="group bento-card col-span-5 glass-card flex items-center gap-2.5 px-5 py-3 rounded-2xl transition-all cursor-pointer" style={{ "--cat-bg": categoryColors["upi-help"].bg, "--cat-color": categoryColors["upi-help"].color } as React.CSSProperties}>
              <CategoryIcon categoryId="upi-help" />
              <p className="text-sm font-semibold text-gray-800">{t.upiHelpLabel} &rsaquo;</p>
            </a>
          </div>
        </section>

        {/* Top Issues */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t.topIssues}</h2>
          <TopIssues />
        </section>

        {/* Browse Products */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t.browseProducts}</h2>
          <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {browseProducts.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="group glass-card flex flex-col items-center p-5 rounded-2xl text-center transition-all cursor-pointer"
              >
                <div className="mb-3"><CategoryIcon categoryId={cat.id} noBg /></div>
                <p className="text-sm font-semibold text-gray-800 leading-tight">{getCatName(cat.id, locale, cat.faqCategory)}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Troubleshooting */}
        <section>
          <TroubleshootingEntry />
        </section>

        {/* Contact Support */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t.contactSupport}</h2>
          <ContactSupport />
        </section>

        {/* Videos */}
        <section><VideoCarousel /></section>
      </div>
    </main>
  );
}
