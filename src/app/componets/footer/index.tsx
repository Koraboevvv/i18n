import { memo } from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation()
  return (
    <footer className="bg-gray-100 py-4">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-700 text-sm">
        <p>© 2025 {t("header.name")}. {t("footer.nmadur")}</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-blue-600 transition">{t("footer.politic")}</a>
          <a href="#" className="hover:text-blue-600 transition">{t("footer.FAQ")}</a>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
