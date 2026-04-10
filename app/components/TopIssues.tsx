"use client";

import { useState } from "react";
import Link from "next/link";
import { topFAQs } from "../data/faqData";
import { ChevronRightIcon } from "./Icons";
import { useLocale } from "./LocaleContext";
import { uiStrings } from "../data/uiStrings";
import { faqHi } from "../data/faqData.hi";

export default function TopIssues() {
  const [showAll, setShowAll] = useState(false);
  const { locale } = useLocale();
  const t = uiStrings[locale];
  const visible = showAll ? topFAQs : topFAQs.slice(0, 3);

  return (
    <div className="space-y-2">
      {visible.map((faq, i) => {
        const title = locale === "hi" && faqHi[faq.questionId] ? faqHi[faq.questionId].question : faq.title;
        return (
          <Link
            key={i}
            href={`/category/${faq.categoryId}/${faq.questionId}`}
            className="flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group"
          >
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <span className="text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0" style={{ backgroundColor: "#6C849D0D", color: "#6C849D" }}>
                {i + 1}
              </span>
              <p className="text-sm font-medium text-gray-800 line-clamp-2 min-w-0">{title}</p>
            </div>
            <ChevronRightIcon sx={{ fontSize: 20, color: "#9CA3AF" }} className="flex-shrink-0 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        );
      })}
      {topFAQs.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm font-medium transition-colors pt-1 w-full text-center" style={{ color: "#6C849D" }}
        >
          {showAll ? t.showLess : t.viewMore}
        </button>
      )}
    </div>
  );
}
