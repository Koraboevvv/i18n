import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="text-2xl font-extrabold text-blue-600 tracking-wide"
        >
          {t("header.name")}
        </Link>

        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600 transition-colors">
            {t("header.home")}
          </Link>
          <Link to="/about" className="hover:text-blue-600 transition-colors">
            {t("header.about")}
          </Link>
          <Link to="/products" className="hover:text-blue-600 transition-colors">
            {t("header.product")}
          </Link>
          <Link to="/contact" className="hover:text-blue-600 transition-colors">
            {t("header.contact")}
          </Link>
        </nav>

        <div className="hidden md:flex gap-2">
          <button
            onClick={() => i18n.changeLanguage("en")}
            className="px-2 py-1 text-sm border rounded hover:bg-blue-50"
          >
            EN
          </button>
          <button
            onClick={() => i18n.changeLanguage("ru")}
            className="px-2 py-1 text-sm border rounded hover:bg-blue-50"
          >
            RU
          </button>
          <button
            onClick={() => i18n.changeLanguage("uz")}
            className="px-2 py-1 text-sm border rounded hover:bg-blue-50"
          >
            UZ
          </button>
        </div>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-md border-t border-gray-100">
          <nav className="flex flex-col gap-4 p-4 text-gray-700 font-medium">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition-colors"
            >
              {t("header.home")}
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition-colors"
            >
              {t("header.about")}
            </Link>
            <Link
              to="/products"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition-colors"
            >
              {t("header.product")}
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="hover:text-blue-600 transition-colors"
            >
              {t("header.contact")}
            </Link>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => i18n.changeLanguage("en")}
                className="px-2 py-1 text-sm border rounded hover:bg-blue-50"
              >
                EN
              </button>
              <button
                onClick={() => i18n.changeLanguage("ru")}
                className="px-2 py-1 text-sm border rounded hover:bg-blue-50"
              >
                RU
              </button>
              <button
                onClick={() => i18n.changeLanguage("uz")}
                className="px-2 py-1 text-sm border rounded hover:bg-blue-50"
              >
                UZ
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default memo(Header);
