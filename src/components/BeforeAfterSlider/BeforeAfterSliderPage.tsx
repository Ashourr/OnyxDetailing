import { getTranslations } from "next-intl/server";
import { GALLERY_ITEMS } from "@/data/site";
import PageHeader from "../PageHeader/PageHeader";
import BookDetail from "../BookDetail/BookDetail";
import BeforeAfterCompare from "./BeforeAfterCompare";

export default async function GalleryPage() {
  const t = await getTranslations("gallery");

  return (
    <main className="bg-onyx-bg">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
            {GALLERY_ITEMS.map((item) => {
              const carName = t(`items.${item.key}.car`);
              const serviceName = t(`items.${item.key}.service`);

              return (
                <article
                  key={item.key}
                  className="onyx-card flex flex-col gap-4 rounded-3xl p-3.5 sm:p-4 hover:border-onyx-icon/45 transition-colors"
                >
                  <BeforeAfterCompare
                    before={item.before}
                    after={item.after}
                    beforeLabel={t("before")}
                    afterLabel={t("after")}
                    carName={carName}
                  />
                  <div className="px-2 pb-1">
                    <h2 className="text-lg font-bold text-onyx-text">
                      {carName}
                    </h2>
                    <p className="text-sm text-onyx-muted mt-0.5">
                      {serviceName}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <BookDetail />
    </main>
  );
}
